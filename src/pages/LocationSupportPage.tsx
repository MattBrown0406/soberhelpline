import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Calendar, CheckCircle2, ExternalLink, MapPin, PhoneCall, Scale } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import AfterHoursSafetyStrip from "@/components/AfterHoursSafetyStrip";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trackConversionEvent, trackPhoneClick } from "@/lib/conversionTracking";
import { freedomBridgeUrl } from "@/lib/freedomBridge";
import { mattBrownPersonSchema } from "@/lib/mattBrownSchema";
import { citiesInRegion, locationLabel, locationPageByPath, type LocationHub, type LocationPage } from "@/data/locationPages";
import NotFound from "./NotFound";

const SITE = "https://soberhelpline.com";

const hubs: Record<LocationHub, { label: string; to: string }> = {
  "western-us": { label: "Western U.S.", to: "/addiction-intervention-western-us" },
  "western-canada": { label: "Western Canada", to: "/addiction-intervention-western-canada" },
  "us-cities": { label: "Families by city", to: "/addiction-intervention-by-city" },
};

const warningSigns = [
  "Your loved one refuses treatment, or keeps agreeing to go and then backing out.",
  "There is overdose risk, dangerous alcohol withdrawal, psychosis, violence, or another safety concern.",
  "The family is divided, worn out, or sending mixed messages.",
  "Earlier treatment ended in relapse and things are getting worse.",
  "You need treatment, travel and the family's plan lined up at the same time.",
];

const sharedFaq = (page: LocationPage) => [
  {
    question: `Is Sober Helpline a treatment center in ${page.name}?`,
    answer:
      "No. Sober Helpline provides family education, support and intervention planning by phone, video and Zoom. It has no local offices, is not a treatment facility, and takes no referral fees from treatment programs.",
  },
  {
    question: "What does a professional interventionist do?",
    answer:
      "An interventionist helps the family get on the same page, arranges treatment options before the conversation, plans the logistics, prepares what each person will say, and decides in advance what the family will do if their loved one says no.",
  },
];

const learnMore = [
  { to: "/help-for-families-of-alcoholics", label: "How to help a family member with alcoholism" },
  { to: "/family-addiction-education", label: "Free family addiction education, step by step" },
  { to: "/blog/what-to-expect-during-an-intervention", label: "What happens during an addiction intervention" },
  { to: "/blog/how-to-stop-enabling-addiction", label: "How to stop enabling without abandoning them" },
  { to: "/blog/questions-to-ask-treatment-center", label: "Questions to ask a treatment center before you say yes" },
];

const linkClass = "font-semibold text-primary underline underline-offset-4";

export default function LocationSupportPage() {
  const { pathname } = useLocation();
  const page = locationPageByPath.get(pathname.replace(/\/+$/, ""));
  if (!page) return <NotFound />;

  const url = `${SITE}${page.path}`;
  const hub = hubs[page.hub];
  const isRegion = page.kind === "region";
  const regionCities = isRegion ? citiesInRegion(page.path) : [];
  const place = isRegion ? page.name : `${page.name}, ${page.regionAbbr}`;
  const faqItems = [...page.faq, ...sharedFaq(page)];
  const freedomHref = freedomBridgeUrl({ campaign: "location_pages", content: page.path.replace(/^\//, "").replace(/\//g, "_") });
  const source = `location_${page.path.replace(/^\//, "").replace(/[^a-z0-9]+/g, "_")}`;
  const regionType = page.country === "CA" ? "AdministrativeArea" : "State";

  const breadcrumbs = [
    { name: "Home", to: "/" },
    { name: "Intervention Help", to: "/intervention-help" },
    { name: hub.label, to: hub.to },
    ...(page.regionPath ? [{ name: page.region, to: page.regionPath }] : []),
    { name: page.name, to: page.path },
  ];

  const areaServed = isRegion
    ? { "@type": regionType, name: page.name, ...(page.country === "CA" ? { containedInPlace: { "@type": "Country", name: "Canada" } } : {}) }
    : {
        "@type": "City",
        name: page.name,
        containedInPlace: { "@type": regionType, name: page.region },
      };

  return (
    <>
      <SEOHead
        title={`${page.seoTitle} | Sober Helpline`}
        description={page.metaDescription}
        faqItems={faqItems}
        personJsonLd={mattBrownPersonSchema}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Addiction intervention planning and family support for ${place}`,
            serviceType: "Addiction intervention planning and family addiction support",
            description: `Free weekly family support on Zoom, private family coaching and intervention planning by phone or video for families in ${place}. In-person interventions are arranged through Freedom Interventions.`,
            provider: {
              "@type": "Organization",
              name: "Sober Helpline",
              url: SITE,
              telephone: "+1-458-298-8008",
              founder: { "@type": "Person", name: "Matt Brown" },
            },
            areaServed,
            availableChannel: {
              "@type": "ServiceChannel",
              servicePhone: { "@type": "ContactPoint", telephone: "+1-458-298-8008", contactType: "customer service" },
              serviceUrl: url,
            },
            url,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbs.map((crumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: crumb.name,
              item: `${SITE}${crumb.to === "/" ? "/" : crumb.to}`,
            })),
          },
        ]}
      />

      <div className="min-h-screen bg-background">
        <div className="container py-8 md:py-12">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              {breadcrumbs.map((crumb, index) => (
                <span key={crumb.to}>
                  {index > 0 && <span aria-hidden="true"> / </span>}
                  {index === breadcrumbs.length - 1 ? (
                    <span aria-current="page">{crumb.name}</span>
                  ) : (
                    <Link to={crumb.to} className="hover:underline">{crumb.name}</Link>
                  )}
                </span>
              ))}
            </nav>

            <section>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Remote family support for {place}
              </p>
              <h1 className="text-4xl font-bold tracking-normal text-foreground md:text-5xl">{page.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
              <p className="mt-4 text-muted-foreground">
                Sober Helpline is led by Matt Brown, a Certified Intervention Professional (CIP) based in Oregon with more than 20 years of experience helping families of people with addiction. Everything here is remote: there is no local office, and we take no referral fees from treatment programs.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg" onClick={() => trackConversionEvent("monday_zoom_click", { source })}>
                  <Link to="/family-squares">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    Join free Family Squares
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" onClick={() => trackConversionEvent("intervention_readiness_click", { source })}>
                  <Link to="/family-readiness-intensive">
                    Plan an intervention
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <a href="tel:+14582988008" onClick={() => trackPhoneClick(source)}>
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    Call (458) 298-8008
                  </a>
                </Button>
              </div>
            </section>

            <section className="mt-12" aria-labelledby="how-we-help">
              <h2 id="how-we-help" className="text-2xl font-bold text-foreground md:text-3xl">How Sober Helpline helps families in {page.name}</h2>
              <ol className="mt-6 space-y-4">
                <li>
                  <Card><CardContent className="p-5">
                    <h3 className="font-semibold text-foreground">1. Free family support every Monday</h3>
                    <p className="mt-2 text-muted-foreground">
                      <Link to="/family-squares" className={linkClass}>Family Squares</Link> is a free family meeting on Zoom every Monday at 7:00 PM {page.country === "CA" ? "in Bend, Oregon" : "Pacific"}. In {page.name} that is <strong className="text-foreground">{page.meetingTime}</strong>. Bring your questions, hear from families facing the same thing, or just listen.
                    </p>
                  </CardContent></Card>
                </li>
                <li>
                  <Card><CardContent className="p-5">
                    <h3 className="font-semibold text-foreground">2. Private coaching and intervention planning</h3>
                    <p className="mt-2 text-muted-foreground">
                      <Link to="/family-coaching" className={linkClass}>Family coaching</Link> by phone or video helps you stop enabling, set boundaries you can hold, and talk with your loved one without a fight. The <Link to="/family-readiness-intensive" className={linkClass}>Family Readiness Intensive</Link> helps you decide whether a formal intervention is the right step, who should be involved, and which treatment options fit, before anyone talks to your loved one.
                    </p>
                  </CardContent></Card>
                </li>
                <li>
                  <Card><CardContent className="p-5">
                    <h3 className="font-semibold text-foreground">3. A professionally led intervention, if it comes to that</h3>
                    <p className="mt-2 text-muted-foreground">
                      In-person interventions are arranged through{" "}
                      <a href={freedomHref} target="_blank" rel="noopener noreferrer" className={linkClass} onClick={() => trackConversionEvent("freedom_interventions_click", { source })}>
                        Freedom Interventions<ExternalLink className="ml-1 inline h-3 w-3" aria-hidden="true" />
                      </a>
                      {page.country === "CA"
                        ? ". Ask them directly whether they can travel to your community; availability in Canada is not guaranteed."
                        : `, which works with families nationwide. Ask them about availability and travel for ${page.name}.`}
                    </p>
                  </CardContent></Card>
                </li>
              </ol>
            </section>

            <section className="mt-12" aria-labelledby="local-context">
              <h2 id="local-context" className="text-2xl font-bold text-foreground md:text-3xl">What families in {page.name} often run into</h2>
              <ul className="mt-5 space-y-3">
                {page.localContext.map((item) => (
                  <li key={item} className="flex gap-3 text-muted-foreground">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {page.legalNote && (
              <section className="mt-12" aria-labelledby="legal-note">
                <h2 id="legal-note" className="flex items-center gap-2 text-2xl font-bold text-foreground md:text-3xl">
                  <Scale className="h-6 w-6 text-primary" aria-hidden="true" />
                  Involuntary treatment in {page.region}
                </h2>
                <p className="mt-4 text-muted-foreground">{page.legalNote}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  This is general information, not legal advice. See our <Link to="/legal-issues-guide" className={linkClass}>legal issues guide for families</Link>.
                </p>
              </section>
            )}

            {regionCities.length > 0 && (
              <section className="mt-12" aria-labelledby="cities">
                <h2 id="cities" className="text-2xl font-bold text-foreground md:text-3xl">Family support by city in {page.name}</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {regionCities.map((city) => (
                    <Link key={city.path} to={city.path} className="flex items-center gap-2 rounded-lg border border-border p-4 font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5">
                      <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                      Addiction intervention and family support in {city.name}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-12" aria-labelledby="warning-signs">
              <h2 id="warning-signs" className="text-2xl font-bold text-foreground md:text-3xl">When it may be time for a professional intervention</h2>
              <ul className="mt-5 list-disc space-y-2 pl-6 text-muted-foreground">
                {warningSigns.map((sign) => <li key={sign}>{sign}</li>)}
              </ul>
              <p className="mt-4 text-muted-foreground">
                Not sure yet? Read the <Link to="/intervention-help" className={linkClass}>intervention help guide</Link> or take the <Link to="/enabling-self-assessment" className={linkClass}>enabling self-assessment</Link>.
              </p>
            </section>

            <section className="mt-12" aria-labelledby="resources">
              <h2 id="resources" className="text-2xl font-bold text-foreground md:text-3xl">Crisis lines and family resources for {page.name}</h2>
              <p className="mt-3 text-muted-foreground">If anyone is in immediate danger or may have overdosed, call 911.</p>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {page.resources.map((resource) => (
                  <Card key={resource.name}><CardContent className="p-5">
                    <h3 className="font-semibold text-foreground">{resource.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{resource.description}</p>
                    <p className="mt-3 flex flex-wrap gap-4 text-sm">
                      {resource.phone && (
                        <a href={`tel:${resource.phone.replace(/[^0-9+]/g, "")}`} className="font-semibold text-primary hover:underline">
                          {resource.phone}
                        </a>
                      )}
                      {resource.url && (
                        <a href={resource.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                          {new URL(resource.url).hostname.replace(/^www\./, "")}
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </p>
                  </CardContent></Card>
                ))}
              </div>
            </section>

            <section className="mt-12" aria-labelledby="faq">
              <h2 id="faq" className="text-2xl font-bold text-foreground md:text-3xl">Common questions from families in {page.name}</h2>
              <div className="mt-6 space-y-6">
                {faqItems.map((item) => (
                  <div key={item.question}>
                    <h3 className="font-semibold text-foreground">{item.question}</h3>
                    <p className="mt-2 text-muted-foreground">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-12" aria-labelledby="learn">
              <h2 id="learn" className="text-2xl font-bold text-foreground md:text-3xl">Start learning tonight</h2>
              <ul className="mt-5 space-y-2">
                {learnMore.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="inline-flex items-center gap-2 text-primary hover:underline">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {page.nearby.length > 0 && (
              <section className="mt-12" aria-labelledby="nearby">
                <h2 id="nearby" className="text-xl font-bold text-foreground">Families nearby</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {page.nearby.map((to) => (
                    <Link key={to} to={to} className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary">
                      {locationLabel(to)}
                    </Link>
                  ))}
                  <Link to={hub.to} className="rounded-lg border border-primary/40 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/5">
                    All of {hub.label === "Families by city" ? "our city pages" : `the ${hub.label}`}
                  </Link>
                </div>
              </section>
            )}

            <p className="mt-10 text-sm text-muted-foreground">
              This page describes remote family support and how in-person interventions are arranged. It does not promise local staff in {page.name} or a particular outcome. Resource details can change; confirm with each service.
            </p>
          </div>
        </div>
        <AfterHoursSafetyStrip source={source} />
      </div>
    </>
  );
}
