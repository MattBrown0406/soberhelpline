import { Link } from "react-router-dom";

// Western states the intervention hub covers. Texas pages link to the general
// intervention guide instead.
const WESTERN_STATES = new Set(["Washington", "Oregon", "California", "Idaho", "Nevada", "Arizona", "Utah", "Colorado", "New Mexico"]);

// Remote intervention planning, and where in-person interventions are
// arranged. Never promises local staff or an outcome.
export default function InterventionHelpCallout({ place, state }: { place: string; state: string }) {
  const linkClass = "font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const western = WESTERN_STATES.has(state);
  const slug = place.toLowerCase().replace(/[^a-z0-9]+/g, "_");
  return (
    <section aria-labelledby={`intervention-${slug}`} className="py-10">
      <div className="container max-w-4xl mx-auto px-4">
        <h2 id={`intervention-${slug}`} className="text-2xl md:text-3xl font-bold text-logo-blue">
          Considering an intervention in {place}?
        </h2>
        <p className="mt-4 text-muted-foreground">
          If your loved one keeps refusing treatment, you can start planning an intervention by phone or video with Matt Brown, a Certified Intervention Professional (CIP) with more than 20 years of experience. The <Link to="/family-readiness-intensive" className={linkClass}>Family Readiness Intensive</Link> helps your family decide whether a formal intervention is the right step and what to do first.
        </p>
        <p className="mt-4 text-muted-foreground">
          In-person interventions are arranged through{" "}
          <a href="https://freedominterventions.com/interventionist" className={linkClass}>Freedom Interventions</a>
          , which works with families nationwide; ask them about availability in {place}.{" "}
          {western ? (
            <>See <Link to="/addiction-intervention-western-us" className={linkClass}>intervention help across the western U.S.</Link></>
          ) : (
            <>See the <Link to="/intervention-help" className={linkClass}>intervention help guide</Link>.</>
          )}
        </p>
      </div>
    </section>
  );
}
