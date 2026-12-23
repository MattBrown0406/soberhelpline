# Lovable prompt: unsubscribe link in every email + remove one address

Paste everything below the line into Lovable. Do NOT run on a Monday (Family Squares day).
The filled-in copy with the real address lives only on the owner's Desktop; this public
file keeps a placeholder. Never write the address into a commit, a migration file or a report.

---

Please apply GitHub main (the "email unsubscribe link" change) in these steps, in order. Stop and tell me if any step fails. Report counts and yes/no only: no email addresses, no secrets, no headers, no job commands.

**Step 0 — read-only checks (report each answer):**
a) Does table public.email_suppression_list exist? (yes/no)
b) `select has_table_privilege('service_role', 'public.email_suppression_list', 'SELECT'), has_table_privilege('service_role', 'public.email_suppression_list', 'INSERT');` (two yes/no)
c) Is the edge function secret FOLLOWUP_AUTOMATION_SECRET set? (yes/no only; do not show it)
d) `select count(*) from public.email_suppression_list;` (a number)

**Step 1 — only if 0b showed INSERT = no:** create a migration file in supabase/migrations with exactly:
```sql
GRANT SELECT, INSERT ON public.email_suppression_list TO service_role;
```
and apply it. If INSERT was already yes, skip this step and say "skipped".

**Step 2 — data change (not a schema migration; run it as a one-time data step):** stop all email and weekly automatic registration for one address. The address is: <ADDRESS TO REMOVE>
```sql
insert into public.email_suppression_list (email, reason)
select lower(trim('<ADDRESS TO REMOVE>')), 'Asked by reply to be removed from all mailings'
where not exists (
  select 1 from public.email_suppression_list
  where lower(trim(email)) = lower(trim('<ADDRESS TO REMOVE>'))
);
update public.zoom_meeting_registrations
set auto_register = false
where lower(trim(email)) = lower(trim('<ADDRESS TO REMOVE>')) and auto_register = true;
```
Report: rows inserted (0 or 1) and registration rows updated (a number). Do not show the address.

**Step 3 — deploy edge functions from main.**
- New function `email-unsubscribe` (public: supabase/config.toml sets verify_jwt = false for it; the encrypted link is its permission).
- Every function that loads supabase/functions/_shared/suppression.ts, which now adds the unsubscribe footer and List-Unsubscribe headers to every email:
   - app-family-squares-owner-notification
   - paypal-subscriptions
   - process-consultation-booking
   - process-family-squares-followups
   - replace-tonight-zoom-meeting
   - resend-zoom-links
   - send-abandoned-booking-followup
   - send-after-meeting-followup
   - send-apology-reregistration
   - send-app-download-blast
   - send-attendee-followup
   - send-cancellation-email
   - send-content-report
   - send-custom-email
   - send-family-squares-kiosk-followups
   - send-family-squares-return
   - send-forum-notifications
   - send-free-membership-email
   - send-meeting-cancellation-poll
   - send-member-weekly-note
   - send-member-zoom-reminder
   - send-monthly-provider-analytics
   - send-payment-declined
   - send-provider-notification
   - send-survey-emails
   - send-testimonial-request
   - send-weekly-blog-digest
   - send-weekly-zoom-report
   - send-welcome-email
   - send-zoom-comeback-outreach
   - send-zoom-invitation-outreach
   - send-zoom-reengagement
   - send-zoom-registration-email
   - send-zoom-starting-soon
   - submit-provider-inquiry
Do not invoke any of them by hand, do not run any schedule manually, and do not change any schedule.

**Step 4 — Publish** the frontend (new page /unsubscribe).

**Step 5 — checks (report each):**
a) POST to the email-unsubscribe function with JSON body {"t":"not-a-real-token"} and no Authorization header: report the HTTP status (expected 400, NOT 401).
b) `select count(*) from public.email_suppression_list where lower(trim(email)) = lower(trim('<ADDRESS TO REMOVE>'));` (expected 1)
c) `select count(*) from public.zoom_meeting_registrations where lower(trim(email)) = lower(trim('<ADDRESS TO REMOVE>')) and auto_register = true;` (expected 0)
d) `select count(*) from public.email_suppression_list;` (the step 0d number, plus at most 1)
e) Is https://soberhelpline.com/unsubscribe live after publishing? (yes/no)
