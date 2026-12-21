import { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import MondayAfterRegistration from "@/components/MondayAfterRegistration";
import { supabase } from "@/integrations/supabase/client";
import { getInboundSource, trackConversionEvent } from "@/lib/conversionTracking";
import { getNextMeetingDate, registrationFailureMessage } from "@/lib/mondayRegistration";

interface Props {
  /** Where the invitation is shown, for tracking (e.g. "blog_article_end"). */
  source: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Registers for the free Monday meeting without leaving the page: a first name and an email.
 * It uses the same registration as /family-squares, so the Zoom link, reminders and follow-ups
 * are the same. Loaded only when someone taps "Save my free spot".
 */
const MondayQuickSignup = ({ source }: Props) => {
  const location = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<null | { already: boolean; emailSent: boolean; date: string }>(null);
  const started = useRef(false);
  const inlineSource = `${source}_inline`;

  const trackStart = () => {
    if (started.current) return;
    started.current = true;
    trackConversionEvent("monday_zoom_registration_start", { source: inlineSource });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const firstName = name.trim();
    const address = email.trim();
    if (!firstName) { setError("Add your first name."); return; }
    if (!EMAIL.test(address)) { setError("Check your email address."); return; }
    setError("");
    setBusy(true);
    const date = getNextMeetingDate();
    const inbound = getInboundSource();
    try {
      const { data, error: failed } = await supabase.functions.invoke("public-register-monday-zoom", {
        body: {
          name: firstName,
          email: address,
          meeting_date: date,
          language: "en",
          attribution: {
            fromNme: inbound.utm_source === "nomoreenabling",
            pagePath: location.pathname,
            utmSource: inbound.utm_source,
            utmCampaign: inbound.utm_campaign,
            utmContent: inbound.utm_content,
          },
        },
      });
      if (failed) throw failed;
      if (data?.success !== true) throw new Error("not registered");
      const already = data.alreadyRegistered === true;
      if (!already) {
        trackConversionEvent("monday_zoom_registration_submit", { source: inlineSource, label: date });
        trackConversionEvent("monday_zoom_registration_success", { source: inlineSource, label: date });
      }
      setDone({ already, emailSent: data.emailSent !== false, date });
    } catch (err) {
      setError(await registrationFailureMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="mt-6 border-t border-logo-blue/20 pt-6" role="status" data-testid="monday-quick-done">
        <p className="flex items-start gap-2 text-base font-semibold text-foreground">
          <Check className="mt-0.5 h-5 w-5 shrink-0 text-logo-blue" aria-hidden="true" />
          {done.already ? "You're already registered for this Monday." : "Your spot is saved."}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {done.already || done.emailSent
            ? "Your Zoom link is in your email. Come with your camera off if you like."
            : "We couldn't send the email just now. Open the Family Squares page on Monday to join."}
        </p>
        <MondayAfterRegistration nextMeetingDate={done.date} email={email.trim()} />
      </div>
    );
  }

  return (
    <form onSubmit={submit} onFocusCapture={trackStart} className="mt-6 border-t border-logo-blue/20 pt-6" noValidate data-testid="monday-quick-form">
      <p className="mb-3 text-sm text-muted-foreground">
        By registering, you acknowledge that this meeting is recorded and archived. Recordings are available to paid Sober Helpline members inside the membership area.
      </p>
      <div className="grid gap-3 sm:grid-cols-[1fr_1.4fr_auto] sm:items-end">
        <div>
          <Label htmlFor="monday-quick-name">First name</Label>
          <Input id="monday-quick-name" autoComplete="given-name" maxLength={100} value={name} onChange={(e) => setName(e.target.value)} placeholder="First name is fine" />
        </div>
        <div>
          <Label htmlFor="monday-quick-email">Email (for your Zoom link)</Label>
          <Input id="monday-quick-email" type="email" autoComplete="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" />
        </div>
        <Button type="submit" size="lg" disabled={busy} className="gap-2 bg-logo-blue text-white hover:bg-logo-blue/90">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
          {busy ? "Saving…" : "Save my spot"}
        </Button>
      </div>
      {error ? <p className="mt-2 text-sm text-destructive" role="alert">{error}</p> : null}
      <p className="mt-3 text-xs text-muted-foreground">
        We email your Zoom link and meeting reminders. See our <Link to="/privacy" className="underline">privacy policy</Link>.
        {" "}Want to send a question ahead or ask for a call? <Link to="/family-squares" className="underline" onClick={() => trackConversionEvent("monday_zoom_click", { source: `${source}_more_options` })}>Use the full form</Link>.
      </p>
    </form>
  );
};

export default MondayQuickSignup;
