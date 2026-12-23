import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, MailX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEOHead from "@/components/SEOHead";
import { supabase } from "@/integrations/supabase/client";

type Phase = "ask" | "working" | "done" | "error";

/**
 * Reached from the "Unsubscribe from all Sober Helpline emails" link at the
 * bottom of every email. Nothing changes until the person presses the button
 * (mail scanners open links).
 */
const Unsubscribe = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("t") || "";
  const [phase, setPhase] = useState<Phase>("ask");
  const linkLooksRight = /^[A-Za-z0-9_-]{40,600}$/.test(token);

  const confirm = async () => {
    setPhase("working");
    try {
      const { data, error } = await supabase.functions.invoke("email-unsubscribe", { body: { t: token } });
      if (error || data?.ok !== true) throw error ?? new Error("not ok");
      setPhase("done");
    } catch {
      setPhase("error");
    }
  };

  return (
    <>
      <SEOHead
        title="Unsubscribe | Sober Helpline"
        description="Stop getting emails from Sober Helpline."
        noIndex={true}
      />
      <div className="container mx-auto flex min-h-[60vh] max-w-lg items-center px-4 py-12">
        <Card className="w-full">
          <CardContent className="pt-6 text-center">
            {phase === "done" ? (
              <>
                <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-logo-green" aria-hidden="true" />
                <h1 className="text-xl font-bold text-foreground">You are unsubscribed</h1>
                <p className="mt-3 text-muted-foreground">
                  Sober Helpline will not send any more emails to this address. If you were signed up for Family
                  Squares automatically each week, that is turned off too.
                </p>
                <p className="mt-3 text-muted-foreground">
                  Changed your mind, or need emails about a coaching session you booked? Call us at (458) 298-8008.
                </p>
                <Button asChild variant="outline" className="mt-6">
                  <Link to="/">Go to Sober Helpline</Link>
                </Button>
              </>
            ) : !linkLooksRight ? (
              <>
                <MailX className="mx-auto mb-4 h-12 w-12 text-muted-foreground" aria-hidden="true" />
                <h1 className="text-xl font-bold text-foreground">This link is incomplete</h1>
                <p className="mt-3 text-muted-foreground">
                  Open the "Unsubscribe" link at the bottom of one of our emails again, or reply to any of our emails
                  with the word "Unsubscribe" and we will take you off the list.
                </p>
              </>
            ) : (
              <>
                <MailX className="mx-auto mb-4 h-12 w-12 text-primary" aria-hidden="true" />
                <h1 className="text-xl font-bold text-foreground">Unsubscribe from Sober Helpline emails?</h1>
                <p className="mt-3 text-muted-foreground">
                  This stops every email from Sober Helpline to this address, including the weekly article digest,
                  Family Squares reminders and weekly automatic registration.
                </p>
                {phase === "error" && (
                  <p role="alert" className="mt-4 text-sm text-destructive">
                    That did not go through. Please try again, or reply to any of our emails with the word
                    "Unsubscribe".
                  </p>
                )}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button onClick={confirm} disabled={phase === "working"} className="gap-2">
                    {phase === "working" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                    Yes, unsubscribe me
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/">Keep getting emails</Link>
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default Unsubscribe;
