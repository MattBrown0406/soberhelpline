import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Phone, ArrowLeft, Video, Users, Clock, Calendar, Loader2, CheckCircle2, Monitor, MessagesSquare, Shield, ArrowRight, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import logo from "@/assets/logo.png";
import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { useToast } from "@/hooks/use-toast";
import SEOHead from "@/components/SEOHead";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import FamilyNextStepCTA from "@/components/FamilyNextStepCTA";
import MondayAfterRegistration from "@/components/MondayAfterRegistration";
import SoberHelplineAppStoreBadge from "@/components/SoberHelplineAppStoreBadge";
import { getInboundSource, trackConversionEvent } from "@/lib/conversionTracking";
import { formatMeetingDay, formatViewerTime, getMondayMeeting } from "@/data/memberLibrary";
import { pacificToday } from "@/lib/dateOnly";
import { arrivedFromApp } from "@/lib/webSession";
import { z } from "zod";

const REGISTRATION_FAILED_MESSAGE = "Registration could not be completed. Please try again.";

// What to tell the visitor when the request fails. The function sends its own
// plain sentence in the response body; the error object itself only carries an
// internal sentence, which is never shown.
async function registrationFailureMessage(err: unknown): Promise<string> {
  const context = (err as { context?: unknown } | null)?.context;
  if (typeof Response !== "undefined" && context instanceof Response) {
    try {
      const body = await context.clone().json();
      if (typeof body?.error === "string" && body.error.trim()) return body.error.trim();
    } catch {
      // No readable body: fall through to the plain sentence.
    }
  }
  return REGISTRATION_FAILED_MESSAGE;
}

function getNextMeetingDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit",
    day: "2-digit", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const date = new Date(Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day)));
  const day = date.getUTCDay();
  const days = day === 1 && Number(values.hour) < 20 ? 0 : (8 - day) % 7 || 7;
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const buildRegistrationSchema = (options: { requireName: boolean; requireEmail: boolean }) => z.object({
  name: options.requireName
    ? z.string().trim().min(1, "Name is required").max(100)
    : z.string().trim().max(100).optional().default(""),
  email: options.requireEmail
    ? z.string().trim().email("Please enter a valid email address").max(255)
    : z.union([
        z.literal(""),
        z.string().trim().email("Please enter a valid email address").max(255),
      ]).default(""),
  phone: z.string().trim().max(20).optional().default(""),
  question: z.string().trim().max(1000).optional().default(""),
});

const meetingExpectations = [
  {
    icon: Users,
    title: "A room for family members",
    description: "Parents, spouses, siblings, adult children, and close supporters can bring what they are carrying.",
  },
  {
    icon: MessagesSquare,
    title: "Practical questions, not lectures",
    description: "Use the question box to name what is happening this week so the conversation can stay useful.",
  },
  {
    icon: Shield,
    title: "Support before pressure",
    description: "You do not have to be ready for coaching, treatment decisions, or intervention planning to attend.",
  },
];

const afterRegistrationSteps = [
  "Check your email for the Zoom details.",
  "Forward the confirmation to another family member who should be in the same conversation.",
  "Bring one real situation you want help thinking through this week.",
];

export default function MondayZoomRegistration() {
  const [user, setUser] = useState<User | null>(null);
  // Display only: true once we know whether anyone is signed in, and (for the
  // member question view) whether her profile already supplies a name.
  const [authChecked, setAuthChecked] = useState(false);
  const [profileHasName, setProfileHasName] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  // The seat is saved either way; only say "check your email" when the
  // confirmation email was actually accepted for sending.
  const [confirmationEmailSent, setConfirmationEmailSent] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [meetingInfo, setMeetingInfo] = useState<{ meetingId: string; passcode: string } | null>(null);
  const [isMeetingInfoLoaded, setIsMeetingInfoLoaded] = useState(false);
  const [cancellationReason, setCancellationReason] = useState<string | null>(null);
  const registrationViewTracked = useRef(false);
  // Phone, language and the question box sit behind a link so the first screen
  // asks for a name and an email only.
  const [showMore, setShowMore] = useState(false);
  // Counted once per visit: the first time someone touches the form. Together
  // with page views and completed registrations it shows where people stop.
  const formStartTracked = useRef(false);
  const trackFormStart = () => {
    if (formStartTracked.current) return;
    formStartTracked.current = true;
    if (!isMemberQuestionRef.current) {
      trackConversionEvent("monday_zoom_registration_start", { source: "public_registration_form" });
    }
  };
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const isMemberQuestion = searchParams.get("member") === "true";
  const isMemberQuestionRef = useRef(isMemberQuestion);
  isMemberQuestionRef.current = isMemberQuestion;
  const isFamilySquaresLanding = location.pathname === "/family-squares";
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    question: "",
    requestFollowUp: false,
    consentEmailList: true,
    autoRegister: false,
    preferredContactDate: "",
    preferredContactTime: "",
    preferredTimezone: "America/Los_Angeles",
    language: "en",
  });

  const trimmedName = formData.name.trim();
  const trimmedEmail = formData.email.trim();
  const hasUserEmail = Boolean(user?.email?.trim());
  // Decided once from the profile, not from what is being typed, so the name
  // box does not vanish after the first letter.
  const requireName = !isMemberQuestion || !user || profileHasName !== true;
  const requireEmail = !isMemberQuestion || !hasUserEmail;
  const nextMeetingDate = getNextMeetingDate();
  // "Monday, November 16, 7:00 PM Pacific (10:00 PM your time)"
  const upcomingMeeting = getMondayMeeting();
  const nextMeetingLabel = `${formatMeetingDay(upcomingMeeting.start)}, 7:00 PM Pacific${
    upcomingMeeting.viewerInOtherZone ? ` (${formatViewerTime(upcomingMeeting.start)} your time)` : ""
  }`;

  const getRegistrationAttribution = useCallback(() => {
    const inboundSource = getInboundSource();
    const fromNme =
      searchParams.get("utm_source") === "nomoreenabling" ||
      inboundSource.utm_source === "nomoreenabling" ||
      inboundSource.first_landing_path === "/from-no-more-enabling";

    return {
      fromNme,
      pagePath: location.pathname,
      utmSource: searchParams.get("utm_source") || inboundSource.utm_source,
      utmCampaign: searchParams.get("utm_campaign") || inboundSource.utm_campaign,
      utmContent: searchParams.get("utm_content") || inboundSource.utm_content,
    };
  }, [location.pathname, searchParams]);

  useEffect(() => {
    if (registrationViewTracked.current) return;
    registrationViewTracked.current = true;

    const attribution = getRegistrationAttribution();

    trackConversionEvent("monday_zoom_registration_view", {
      source: attribution.fromNme ? "nme_family_squares_registration" : isMemberQuestion ? "member_question_form" : "public_registration_form",
      label: isFamilySquaresLanding ? "/family-squares" : "/monday-zoom-registration",
      fromNme: attribution.fromNme,
    });
  }, [getRegistrationAttribution, isFamilySquaresLanding, isMemberQuestion]);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setAuthChecked(true);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setAuthChecked(true);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user?.email) {
      setFormData((prev) => ({ ...prev, email: user.email || "" }));
    }
    if (user && isMemberQuestion) {
      const fetchProfile = async () => {
        const { data } = await supabase
          .from("profiles")
          .select("first_name, last_name")
          .eq("id", user.id)
          .maybeSingle();
        const fullName = data ? [data.first_name, data.last_name].filter(Boolean).join(" ") : "";
        if (fullName) setFormData((prev) => ({ ...prev, name: fullName }));
        setProfileHasName((prev) => prev ?? Boolean(fullName.trim()));
      };
      fetchProfile();
    }
  }, [user, isMemberQuestion]);

  useEffect(() => {
    const fetchMeetingInfo = async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("key, value")
        .in("key", ["monday_zoom_meeting_id", "monday_zoom_passcode"]);

      if (error) {
        console.error("Failed to fetch Monday meeting info:", error);
        setIsMeetingInfoLoaded(true);
        return;
      }

      const meetingId = data?.find((setting) => setting.key === "monday_zoom_meeting_id")?.value;
      const passcode = data?.find((setting) => setting.key === "monday_zoom_passcode")?.value || "";

      if (meetingId) {
        setMeetingInfo({ meetingId, passcode });
      }

      setIsMeetingInfoLoaded(true);
    };

    void fetchMeetingInfo();
  }, []);

  useEffect(() => {
    const checkCancellation = async () => {
      const { data } = await supabase
        .from("cancelled_meeting_dates")
        .select("reason")
        .eq("meeting_date", nextMeetingDate)
        .maybeSingle();
      setCancellationReason(data?.reason ?? null);
    };
    void checkCancellation();
  }, [nextMeetingDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (cancellationReason) {
      toast({
        title: "Meeting cancelled",
        description: cancellationReason,
        variant: "destructive",
      });
      return;
    }



    const payload = {
      ...formData,
      name: trimmedName,
      email: trimmedEmail || user?.email?.trim() || "",
    };

    const result = buildRegistrationSchema({ requireName, requireEmail }).safeParse(payload);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    // The member question view exists only to send a question.
    if (isMemberQuestion && !result.data.question) {
      setErrors({ question: "Please type your question." });
      return;
    }

    if (formData.requestFollowUp && (!formData.preferredContactDate || !formData.preferredContactTime)) {
      setErrors({
        preferredContactDate: !formData.preferredContactDate ? "Please choose a date for your follow-up call." : "",
        preferredContactTime: !formData.preferredContactTime ? "Please choose a time for your follow-up call." : "",
      });
      return;
    }

    setErrors({});

    setIsSubmitting(true);

    try {
      const { data: registrationResult, error } = await supabase.functions.invoke("public-register-monday-zoom", {
        body: {
          user_id: user?.id || null,
          name: result.data.name,
          email: result.data.email,
          phone: result.data.phone,
          question: result.data.question,
          question_only: isMemberQuestion,
          request_follow_up: formData.requestFollowUp,
          consent_email_list: formData.consentEmailList,
          meeting_date: nextMeetingDate,
          auto_register: formData.autoRegister,
          preferred_contact_date: formData.requestFollowUp ? formData.preferredContactDate || null : null,
          preferred_contact_time: formData.requestFollowUp ? formData.preferredContactTime || null : null,
          preferred_timezone: formData.requestFollowUp ? formData.preferredTimezone : null,
          language: formData.language,
          // Lead scoring runs server-side from public-register-monday-zoom now;
          // pass attribution along instead of calling the score function directly.
          attribution: !isMemberQuestion ? getRegistrationAttribution() : null,
        },
      });

      if (error) throw error;
      if (registrationResult?.success !== true) throw new Error("Registration could not be completed. Please try again.");
      if (registrationResult.questionSubmitted === true) {
        setSubmitted(true);
        toast({ title: "Question Submitted!", description: "We look forward to seeing you Monday evening!" });
        return;
      }
      if (registrationResult.alreadyRegistered === true) {
        setAlreadyRegistered(true);
        setSubmitted(true);
        toast({ title: "You’re already registered.", description: "We look forward to seeing you Monday evening!" });
        return;
      }

      trackConversionEvent("monday_zoom_registration_submit", {
        source: isMemberQuestion ? "member_question_form" : "public_registration_form",
        label: getNextMeetingDate(),
      });

      trackConversionEvent("monday_zoom_registration_success", {
        source: isMemberQuestion ? "member_question_form" : "public_registration_form",
        label: getNextMeetingDate(),
        requestFollowUp: formData.requestFollowUp,
        autoRegister: formData.autoRegister,
        consentEmailList: formData.consentEmailList,
      });

      const emailSent = registrationResult.emailSent !== false;
      setConfirmationEmailSent(emailSent);
      setSubmitted(true);

      toast({
        title: "Registration Submitted!",
        description: emailSent
          ? "You're registered! Check your email for the Zoom meeting link."
          : "You're registered! Your seat is saved. Use the join button on this page on Monday.",
      });
    } catch (err: unknown) {
      console.error("Registration error:", err);
      const description = await registrationFailureMessage(err);
      toast({
        title: "Registration Failed",
        description,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="container py-16 max-w-2xl mx-auto text-center">
        <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-foreground mb-4">
          {alreadyRegistered ? "You’re already registered." : isMemberQuestion ? "Question Submitted!" : "You're Registered!"}
        </h1>
        <p className="text-muted-foreground text-lg mb-8">
          {alreadyRegistered ? "We look forward to seeing you Monday evening!" : isMemberQuestion
            ? "Thank you for submitting your question. We'll do our best to address it during tonight's meeting."
            : "Thank you for registering for the Family Squares Zoom meeting. When it's time, join directly from this page, no need to leave the site."}
        </p>

        {meetingInfo ? (
          <div className="space-y-4">
            <Link to={`/join-meeting?mn=${meetingInfo.meetingId}&pwd=${encodeURIComponent(meetingInfo.passcode)}`}>
              <Button size="lg" className="gap-2">
                <Monitor className="h-5 w-5" />
                Join Family Squares
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground">
              The meeting is every Monday at 7:00 PM Pacific. You can join up to 30 minutes early.
            </p>
          </div>
        ) : isMeetingInfoLoaded ? (
          <p className="text-sm text-muted-foreground">
            You'll receive the meeting details via email before the meeting.
          </p>
        ) : (
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading meeting details...
          </div>
        )}

        {!confirmationEmailSent && !alreadyRegistered && !isMemberQuestion && (
          <div className="mt-6 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-4 text-left" role="status">
            <p className="text-sm text-amber-900 dark:text-amber-200">
              <strong>Your seat is saved, but we couldn't send your confirmation email just now.</strong> You don't need it to attend: come back to this page on Monday at 7:00 PM Pacific to join. You'll also get a reminder email about an hour before the meeting.
            </p>
          </div>
        )}

        {isMemberQuestion ? (
          <div className="mt-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 text-left">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>📨 Share this with your family.</strong> If there's anyone else in your family who could benefit from this meeting, a spouse, sibling, parent, or adult child, send them this page so they can register too. Anyone with the link can join. The more of your family that shows up, the more you'll all get out of it.
            </p>
          </div>
        ) : (
          <MondayAfterRegistration nextMeetingDate={nextMeetingDate} email={formData.email.trim() || user?.email || ""} phone={formData.phone.trim()} />
        )}

        {!isMemberQuestion && (
          <div className="mt-10">
            <TestimonialCarousel />
            <FamilyNextStepCTA
              className="mt-8 text-left"
              heading="Need more than the Monday meeting?"
              subheading="The free Zoom is a strong first step. If your situation feels urgent, private, or high-risk, these paths help you move from group support into direct coaching or intervention planning."
            />
          </div>
        )}

        <div className="flex gap-4 justify-center mt-8">
          <Link to={isMemberQuestion ? "/family-education" : "/"}>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {isMemberQuestion ? "Back to Education Center" : "Back to Home"}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // The cancellation notice and the form are each defined once and placed by the
  // layout below: at the top beside the headline for visitors, under the member
  // heading for members submitting a question.
  const cancellationNotice = cancellationReason ? (
      <div className="mx-auto mb-6 max-w-2xl rounded-xl border-2 border-destructive/40 bg-destructive/5 p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <p className="mb-1 font-semibold text-foreground">This week's meeting is cancelled</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{cancellationReason}</p>
          </div>
        </div>
      </div>
  ) : null;

  const registrationCard = (
    <Card id="register" className="mx-auto w-full max-w-2xl border-2 shadow-lg scroll-mt-24">

      <CardHeader className="bg-muted/30 rounded-t-lg border-b border-border/50 py-4">
        <CardTitle className="text-lg text-foreground flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse" />
          {isMemberQuestion ? "Your Question" : "Register for the Meeting"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} onFocusCapture={trackFormStart} className="space-y-4 pt-4">
          {(!isMemberQuestion || requireName) && (
            <div className="space-y-2">
              <Label htmlFor="name">Your Name {requireName ? "*" : ""}</Label>
              <Input id="name" required={requireName} placeholder="First name is fine" value={formData.name} onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))} className={errors.name ? "border-destructive" : ""} />
              {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
            </div>
          )}

          {(!isMemberQuestion || requireEmail) && (
            <div className="space-y-2">
              <Label htmlFor="email">Email Address {requireEmail ? "*" : ""}</Label>
              <Input id="email" type="email" required={requireEmail} placeholder="your@email.com" value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} className={errors.email ? "border-destructive" : ""} />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>
          )}

          {/* Optional details. Members submitting a question see them straight away. */}
          {!isMemberQuestion && !showMore && (
            <button
              type="button"
              onClick={() => setShowMore(true)}
              className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              Add a question for Monday or a phone number (optional)
            </button>
          )}
          {(isMemberQuestion || showMore) && (
            <>
          {!isMemberQuestion && (
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number <span className="text-muted-foreground font-normal">(Optional)</span></Label>
              <Input id="phone" type="tel" placeholder="(555) 123-4567" value={formData.phone} onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))} className={errors.phone ? "border-destructive" : ""} />
              {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
            </div>
          )}

          {/* The website is English only. Spanish-speaking families are served at AyudaSobria. */}
          <p className="text-sm text-muted-foreground">
            ¿Prefieres español?{" "}
            <a href="https://ayudasobria.com" className="font-medium text-primary underline underline-offset-4">
              AyudaSobria.com
            </a>{" "}
            ofrece apoyo en español para familias.
          </p>

          <div className="space-y-2">
            <Label htmlFor="question">What would make this meeting useful for you this week? {isMemberQuestion ? "*" : "(Optional)"}</Label>
            <Textarea id="question" placeholder="Share what you're hoping to learn or discuss..." rows={4} value={formData.question} onChange={(e) => setFormData((p) => ({ ...p, question: e.target.value }))} className={errors.question ? "border-destructive" : ""} />
            {errors.question && <p className="text-sm text-destructive">{errors.question}</p>}
          </div>

            </>
          )}

          {!isMemberQuestion && (
            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-3">
                <Checkbox id="autoRegister" checked={formData.autoRegister} onCheckedChange={(checked) => setFormData((p) => ({ ...p, autoRegister: checked === true }))} />
                <Label htmlFor="autoRegister" className="text-sm leading-snug cursor-pointer">
                  Automatically register me for future meetings and send me the new link each week.
                </Label>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox id="followUp" checked={formData.requestFollowUp} onCheckedChange={(checked) => setFormData((p) => ({ ...p, requestFollowUp: checked === true }))} />
                <Label htmlFor="followUp" className="text-sm leading-snug cursor-pointer">
                  I'd like to request a follow-up contact from an interventionist to discuss my situation privately.
                </Label>
              </div>

              {formData.requestFollowUp && (
                <div className="ml-6 space-y-4 p-4 rounded-lg border border-border bg-muted/30">
                  <p className="text-sm text-muted-foreground font-medium">When is the best time to reach you?</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contactDate">Preferred Date *</Label>
                      <Input id="contactDate" type="date" min={pacificToday()} value={formData.preferredContactDate} onChange={(e) => setFormData((p) => ({ ...p, preferredContactDate: e.target.value }))} className={errors.preferredContactDate ? "border-destructive" : ""} />
                      {errors.preferredContactDate && <p className="text-sm text-destructive">{errors.preferredContactDate}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactTime">Preferred Time *</Label>
                      <Input id="contactTime" type="time" value={formData.preferredContactTime} onChange={(e) => setFormData((p) => ({ ...p, preferredContactTime: e.target.value }))} className={errors.preferredContactTime ? "border-destructive" : ""} />
                      {errors.preferredContactTime && <p className="text-sm text-destructive">{errors.preferredContactTime}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Your Timezone</Label>
                    <select id="timezone" value={formData.preferredTimezone} onChange={(e) => setFormData((p) => ({ ...p, preferredTimezone: e.target.value }))} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <option value="America/New_York">Eastern (ET)</option>
                      <option value="America/Chicago">Central (CT)</option>
                      <option value="America/Denver">Mountain (MT)</option>
                      <option value="America/Los_Angeles">Pacific (PT)</option>
                      <option value="America/Anchorage">Alaska (AKT)</option>
                      <option value="Pacific/Honolulu">Hawaii (HT)</option>
                      <option value="America/Phoenix">Arizona (MST - no DST)</option>
                      <option value="America/Halifax">Atlantic (AT)</option>
                      <option value="America/St_Johns">Newfoundland (NT)</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="flex items-start space-x-3">
                <Checkbox id="emailConsent" checked={formData.consentEmailList} onCheckedChange={(checked) => setFormData((p) => ({ ...p, consentEmailList: checked === true }))} />
                <Label htmlFor="emailConsent" className="text-sm leading-snug cursor-pointer">
                  I consent to being added to the email list for updates on special events, resources, or services.
                </Label>
              </div>
            </div>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              isMemberQuestion ? "Submit My Question" : "Register for Family Squares"
            )}
          </Button>

          {!isMemberQuestion && (
            <>
              <p className="text-center text-sm font-medium text-foreground">
                Free. Camera off is fine. No membership needed.
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                By registering, you acknowledge that this meeting is recorded and archived. Recordings are available to paid Sober Helpline members inside the membership area.
              </p>
            </>
          )}
        </form>
      </CardContent>
    </Card>
  );

  // The member question view only works for someone who is signed in, so a
  // visitor who is not sees a way to log in and come straight back here.
  const memberQuestionSignIn = !authChecked ? (
    <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground" role="status">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      Loading...
    </div>
  ) : (
    <Card className="mx-auto w-full max-w-2xl border-2 shadow-lg">
      <CardContent className="space-y-4 p-6 text-center">
        <p className="text-base font-medium text-foreground">Sign in to send a question for Monday.</p>
        <Button asChild size="lg">
          <Link to={`/auth?redirect=${encodeURIComponent(`${location.pathname}${location.search}`)}`}>Log in</Link>
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <>
      <SEOHead
        title={isMemberQuestion ? "Submit a Question for Tonight's Meeting | Sober Helpline" : "Family Squares Free Monday Support Meeting | Sober Helpline"}
        description={isMemberQuestion ? "Already registered for tonight's Family Squares meeting? Submit your question here so we can address it during the live session." : "Register for Family Squares, the free Monday meeting on Zoom for families affected by addiction. Get live support, ask practical questions, and find the next right step."}
        canonicalPath={isMemberQuestion ? undefined : "/family-squares"}
        jsonLd={isMemberQuestion ? undefined : {
          "@context": "https://schema.org",
          "@type": "Event",
          name: "Family Squares",
          description: "A free weekly Zoom support meeting for families affected by addiction.",
          eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: {
            "@type": "VirtualLocation",
            url: `https://soberhelpline.com${isFamilySquaresLanding ? "/family-squares" : "/monday-zoom-registration"}`
          },
          organizer: {
            "@type": "Organization",
            name: "Sober Helpline",
            url: "https://soberhelpline.com",
            telephone: "+1-458-298-8008"
          },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: `https://soberhelpline.com${isFamilySquaresLanding ? "/family-squares" : "/monday-zoom-registration"}`
          },
          // The exact start instant: a fixed "-07:00" was an hour off in winter.
          startDate: upcomingMeeting.start.toISOString(),
          eventSchedule: {
            "@type": "Schedule",
            repeatFrequency: "P1W",
            byDay: "https://schema.org/Monday",
            startTime: "19:00:00",
            scheduleTimezone: "America/Los_Angeles"
          },
          isAccessibleForFree: true
        }}
        faqItems={[
          {
            question: "Is the Monday Family Squares Zoom free?",
            answer: "Yes. The Monday Family Squares Zoom is free for families affected by addiction, and no membership is required to attend.",
          },
          {
            question: "What if my family needs private help before Monday?",
            answer: "Families who need private guidance can book a Crisis Coaching Session or request intervention follow-up during registration.",
          },
          {
            question: "Can this lead to intervention help?",
            answer: "Yes. If your situation may require a professional intervention, Sober Helpline can help you assess readiness and connect the next step with Freedom Interventions.",
          },
        ]}
      />

      <div className="min-h-screen bg-background">
        <main className="container py-6 md:py-12">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Link to={isMemberQuestion ? "/family-education" : "/"} className="inline-flex items-center text-primary hover:text-primary/80 group">
                <ArrowLeft className="h-4 w-4 mr-1 transition-transform group-hover:-translate-x-1" />
                Back
              </Link>
            </div>

            {isMemberQuestion ? (
              <>
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-logo-blue/10 via-logo-blue/5 to-logo-blue/10 border border-logo-blue/20 p-8 md:p-10 mb-8">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-primary/15 mb-4">
                      <Crown className="h-7 w-7 text-primary" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                      Submit a Question for Tonight's Meeting
                    </h1>
                    <p className="text-muted-foreground max-w-lg mx-auto">
                      As a member, you're already registered. Submit a question below and we'll do our best to address it during tonight's session at 7:00 PM Pacific.
                    </p>
                  </div>
                </div>
                {cancellationNotice}
                {user ? registrationCard : memberQuestionSignIn}
              </>
            ) : (
              <>
                <div className="relative md:overflow-hidden md:rounded-xl md:border md:bg-card md:p-8 md:shadow-lg">
                  {/* On a phone: headline, then the form, then the details. On a wide
                      screen the form sits beside the headline and details. */}
                  <div className="grid gap-5 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-8">
                    <div className="min-w-0 lg:col-start-1 lg:row-start-1">
                      <div className="mb-3 inline-flex items-center gap-2 rounded-full border bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                        <Video className="h-4 w-4" />
                        Free weekly family support
                      </div>
                      <h1 className="text-3xl font-extrabold tracking-normal text-foreground md:text-5xl md:leading-tight">
                        Family Squares
                      </h1>
                      <p className="mt-3 flex items-start gap-2 text-sm font-semibold text-foreground md:text-base">
                        <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>Next meeting: {nextMeetingLabel}</span>
                      </p>
                    </div>

                    {/* The form: nobody has to scroll past the rest of the page to register. */}
                    <div className="min-w-0 space-y-4 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                      {cancellationNotice}
                      {registrationCard}
                    </div>

                    <div className="min-w-0 lg:col-start-1 lg:row-start-2">
                      <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                        The weekly soft landing for families affected by addiction. Bring the pattern you are seeing, the conversation you are dreading, or the decision you keep avoiding.
                      </p>
                      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Every Monday, about an hour, live on Zoom</li>
                        <li className="flex items-start gap-2"><Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Open to any family member or concerned loved one. Participate at your comfort level. Camera off or on. Ask questions or just listen. Whatever feels right for you.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <TestimonialCarousel />
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {meetingExpectations.map((item) => (
                    <Card key={item.title} className="border-primary/15 bg-primary/5">
                      <CardContent className="p-5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background text-primary">
                          <item.icon className="h-5 w-5" />
                        </div>
                        <h2 className="mt-4 font-semibold text-foreground">{item.title}</h2>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-logo-green/20 bg-logo-blue/5 p-5">
                  <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-start">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wide text-logo-blue">After you register</p>
                      <h2 className="mt-1 text-2xl font-bold text-foreground">Make the meeting easier to use</h2>
                    </div>
                    <div className="space-y-3">
                      {afterRegistrationSteps.map((step, index) => (
                        <div key={step} className="flex gap-3 text-sm text-muted-foreground">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-logo-blue text-xs font-bold text-white">
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <FamilyNextStepCTA
                  className="mt-6 mb-6"
                  heading="Pick the support level that fits this week"
                  subheading="You can register for the free meeting below, or move directly into private coaching or intervention planning if your family is dealing with urgent risk."
                />

                {/* No membership link for a visitor who came from the app. */}
                <div className={arrivedFromApp() ? "mx-auto mt-6 max-w-md" : "mt-6 grid gap-3 sm:grid-cols-2"}>
                  {!arrivedFromApp() && (
                    <Link to="/family-membership">
                      <Button variant="outline" className="w-full gap-2">
                        <Crown className="h-4 w-4" />
                        Explore Membership After the Meeting
                      </Button>
                    </Link>
                  )}
                  <Link to="/family-coaching">
                    <Button variant="outline" className="w-full gap-2">
                      <Phone className="h-4 w-4" />
                      Private Coaching if You Need More Help
                    </Button>
                  </Link>
                </div>

                <div className="mx-auto mt-6 max-w-2xl rounded-xl border border-logo-blue/20 bg-logo-blue/5 p-4 text-center shadow-sm">
                  <p className="mb-2 text-sm font-semibold text-foreground">With the free iPhone and iPad app, you save your seat once and it is held every Monday. You get a reminder and join in one tap.</p>
                  <SoberHelplineAppStoreBadge className="justify-center" height={42} source="monday_zoom_before_form" />
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
