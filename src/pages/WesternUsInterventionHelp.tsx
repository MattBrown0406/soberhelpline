import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, MapPin, PhoneCall } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import AfterHoursSafetyStrip from "@/components/AfterHoursSafetyStrip";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trackConversionEvent, trackPhoneClick } from "@/lib/conversionTracking";
import { freedomBridgeUrl } from "@/lib/freedomBridge";
import { mattBrownPersonSchema } from "@/lib/mattBrownSchema";

const PAGE_URL = "https://soberhelpline.com/addiction-intervention-western-us";

// Only pages that exist on this site. Each is remote family support for that
// state, not a local office.
const westernStates = [
  { name: "Washington", to: "/washington-family-support", cities: [["Seattle", "/washington/seattle"], ["Tacoma", "/washington/tacoma"], ["Spokane", "/washington/spokane"], ["Bellevue", "/washington/bellevue"], ["Everett", "/washington/everett"], ["Olympia", "/washington/olympia"], ["Vancouver", "/washington/vancouver"]] },
  { name: "Oregon", to: "/oregon-family-support", cities: [["Portland", "/oregon/portland"], ["Salem", "/oregon/salem"], ["Eugene", "/oregon/eugene"], ["Bend", "/oregon/bend"], ["Medford", "/oregon/medford"], ["Gresham", "/oregon/gresham"], ["Hillsboro", "/oregon/hillsboro"]] },
  { name: "California", to: "/california-family-support", cities: [["Sacramento", "/california/sacramento"], ["San Francisco", "/california/san-francisco"], ["Oakland", "/california/oakland"], ["San Jose", "/california/san-jose"], ["Los Angeles", "/california/los-angeles"], ["Long Beach", "/california/long-beach"], ["Orange County", "/california/orange-county"], ["San Diego", "/california/san-diego"], ["Fresno", "/california/fresno"], ["Riverside", "/california/riverside"]] },
  { name: "Idaho", to: "/idaho-family-support", cities: [["Boise", "/idaho/boise"], ["Nampa", "/idaho/nampa"], ["Meridian", "/idaho/meridian"], ["Coeur d'Alene", "/idaho/coeur-d-alene"]] },
  { name: "Nevada", to: "/nevada-family-support", cities: [["Las Vegas", "/nevada/las-vegas"], ["Henderson", "/nevada/henderson"], ["Reno", "/nevada/reno"]] },
  { name: "Arizona", to: "/arizona-family-support", cities: [["Phoenix", "/arizona/phoenix"], ["Tucson", "/arizona/tucson"], ["Scottsdale", "/arizona/scottsdale"]] },
  { name: "Utah", to: "/utah-family-support", cities: [["Salt Lake City", "/utah/salt-lake-city"], ["Provo", "/utah/provo"], ["Ogden", "/utah/ogden"], ["St. George", "/utah/st-george"]] },
  { name: "Colorado", to: "/colorado-family-support", cities: [["Denver", "/colorado/denver"], ["Colorado Springs", "/colorado/colorado-springs"], ["Fort Collins", "/colorado/fort-collins"], ["Boulder", "/colorado/boulder"]] },
  { name: "New Mexico", to: "/new-mexico-family-support", cities: [["Albuquerque", "/new-mexico/albuquerque"], ["Santa Fe", "/new-mexico/santa-fe"], ["Las Cruces", "/new-mexico/las-cruces"]] },
  { name: "Montana", to: "/montana-family-support", cities: [["Billings", "/montana/billings"], ["Missoula", "/montana/missoula"], ["Bozeman", "/montana/bozeman"]] },
  { name: "Wyoming", to: "/wyoming-family-support", cities: [["Cheyenne", "/wyoming/cheyenne"], ["Casper", "/wyoming/casper"]] },
  { name: "Alaska", to: "/alaska-family-support", cities: [["Anchorage", "/alaska/anchorage"], ["Fairbanks", "/alaska/fairbanks"]] },
  { name: "Hawaii", to: "/hawaii-family-support", cities: [["Honolulu", "/hawaii/honolulu"]] },
] as const;

const warningSigns = [
  "Your loved one refuses treatment, or keeps agreeing to go and then backing out.",
  "There is overdose risk, alcohol withdrawal, psychosis, violence, or another safety concern.",
  "The family is divided, worn out, or sending mixed messages.",
  "Earlier treatment ended in relapse and things are getting worse.",
  "You need treatment options, travel, and the family's plan lined up at the same time.",
];

const faqItems = [
  {
    question: "Can you help with an addiction intervention in my western state?",
    answer:
      "Yes. Intervention planning and family coaching happen by phone and video, so families anywhere in Washington, Oregon, California, Idaho, Nevada, Arizona, Utah, Colorado, and New Mexico can start today. In-person interventions are arranged through Freedom Interventions, which works with families throughout the Pacific Northwest and nationwide. Ask them directly about availability and travel for your location.",
  },
  {
    question: "Who leads the intervention planning?",
    answer:
      "Matt Brown, a Certified Intervention Professional (CIP) based in Oregon with more than 20 years of experience helping families of people with addiction. He leads Sober Helpline's free Monday Family Squares meeting and the private readiness planning sessions.",
  },
  {
    question: "What does a professional interventionist do?",
    answer:
      "An interventionist helps the family get on the same page, choose treatment options before the conversation happens, plan the logistics, prepare what each person will say, and decide in advance what the family will do if their loved one says no.",
  },
  {
    question: "Can we start without committing to a full intervention?",
    answer:
      "Yes. Many families start with the free Monday Family Squares meeting on Zoom, or book the Family Readiness Intensive to decide whether a formal intervention is the right step. If it is not, you leave with a plan for what to do instead.",
  },
  {
    question: "Is Sober Helpline a treatment center?",
    answer:
      "No. Sober Helpline provides family education, coaching, and intervention planning. It is not a treatment facility, has no local offices, and does not take referral fees from treatment programs.",
  },
  {
    question: "What should we do if this is an emergency?",
    answer:
      "If anyone is in immediate danger or may have overdosed, call 911. For a mental health or suicide crisis, call or text 988. Intervention planning is for situations where there is time to prepare.",
  },
];

const freedomHref = freedomBridgeUrl({ campaign: "western_us_intervention", content: "hub" });

export default function WesternUsInterventionHelp() {
  return (
    <>
      <SEOHead
        title="Addiction Intervention Help for Western U.S. Families | Sober Helpline"
        description="Intervention planning for families in Washington, Oregon, California, Idaho, Nevada, Arizona, Utah, Colorado and New Mexico, led by a certified interventionist."
        canonicalPath="/addiction-intervention-western-us"
        faqItems={faqItems}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Addiction intervention planning for families in the western United States",
            serviceType: "Addiction intervention planning",
            description:
              "Remote intervention readiness planning and family coaching by phone and video, with in-person interventions arranged through Freedom Interventions.",
            provider: {
              "@type": "Organization",
              name: "Sober Helpline",
              url: "https://soberhelpline.com",
              telephone: "+1-458-298-8008",
            },
            areaServed: westernStates.map((state) => ({ "@type": "State", name: state.name })),
            availableChannel: {
              "@type": "ServiceChannel",
              servicePhone: { "@type": "ContactPoint", telephone: "+1-458-298-8008", contactType: "customer service" },
              serviceUrl: PAGE_URL,
            },
            url: PAGE_URL,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://soberhelpline.com/" },
              { "@type": "ListItem", position: 2, name: "Intervention Help", item: "https://soberhelpline.com/intervention-help" },
              { "@type": "ListItem", position: 3, name: "Western U.S.", item: PAGE_URL },
            ],
          },
        ]}
        personJsonLd={mattBrownPersonSchema}
      />

      <div className="min-h-screen bg-background">
        <div className="container py-8 md:py-12">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              <Link to="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link to="/intervention-help" className="hover:underline">Intervention Help</Link>
              <span aria-hidden="true"> / </span>
              <span>Western U.S.</span>
            </nav>

            <section>
              <h1 className="text-4xl font-bold tracking-normal text-foreground md:text-5xl">
                Addiction intervention help for families in the western U.S.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                If someone you love keeps refusing help and you live in Washington, Oregon, California, Idaho, Nevada, Arizona, Utah, Colorado, or New Mexico, you can start planning an intervention today, by phone or video. Sober Helpline is led by Matt Brown, a Certified Intervention Professional (CIP) based in Oregon with more than 20 years of experience working with families.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" onClick={() => trackConversionEvent("intervention_readiness_click", { source: "western_us_hero" })}>
                  <Link to="/family-readiness-intensive">
                    Plan an intervention
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="tel:4582988008" onClick={() => trackPhoneClick("western_us_hero")}>
                    <PhoneCall className="h-4 w-4" />
                    Call (458) 298-8008
                  </a>
                </Button>
              </div>
            </section>

            <section className="mt-12" aria-labelledby="how-it-works">
              <h2 id="how-it-works" className="text-2xl font-bold text-foreground md:text-3xl">How intervention help works here</h2>
              <ol className="mt-6 space-y-4">
                <li>
                  <Card><CardContent className="p-5">
                    <h3 className="font-semibold text-foreground">1. Start free on Monday night</h3>
                    <p className="mt-2 text-muted-foreground">
                      <Link to="/family-squares" className="font-semibold text-primary underline underline-offset-4" onClick={() => trackConversionEvent("monday_zoom_click", { source: "western_us_steps" })}>Family Squares</Link> is a free family meeting on Zoom every Monday at 7:00 PM Pacific. Bring your intervention questions and hear how other families are handling the same thing.
                    </p>
                  </CardContent></Card>
                </li>
                <li>
                  <Card><CardContent className="p-5">
                    <h3 className="font-semibold text-foreground">2. Decide whether it is intervention-level</h3>
                    <p className="mt-2 text-muted-foreground">
                      The <Link to="/family-readiness-intensive" className="font-semibold text-primary underline underline-offset-4">Family Readiness Intensive</Link> is private planning with Matt Brown. You work out whether a formal intervention is the right move, who needs to be involved, and what treatment options make sense, before anyone talks to your loved one.
                    </p>
                  </CardContent></Card>
                </li>
                <li>
                  <Card><CardContent className="p-5">
                    <h3 className="font-semibold text-foreground">3. Hold the intervention</h3>
                    <p className="mt-2 text-muted-foreground">
                      When a family is ready for a professionally led intervention, it is arranged through{" "}
                      <a href={freedomHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4" onClick={() => trackConversionEvent("freedom_interventions_click", { source: "western_us_steps" })}>
                        Freedom Interventions<ExternalLink className="ml-1 inline h-3 w-3" aria-hidden="true" />
                      </a>
                      , which works with families throughout the Pacific Northwest and nationwide. Ask them about availability and travel for your location.
                    </p>
                  </CardContent></Card>
                </li>
              </ol>
            </section>

            <section className="mt-12" aria-labelledby="warning-signs">
              <h2 id="warning-signs" className="text-2xl font-bold text-foreground md:text-3xl">When it may be time for a professional intervention</h2>
              <ul className="mt-5 list-disc space-y-2 pl-6 text-muted-foreground">
                {warningSigns.map((sign) => <li key={sign}>{sign}</li>)}
              </ul>
              <p className="mt-4 text-muted-foreground">
                Not sure yet? Read the full <Link to="/intervention-help" className="font-semibold text-primary underline underline-offset-4">intervention help guide</Link> for the warning signs and how to choose a next step.
              </p>
            </section>

            <section className="mt-12" aria-labelledby="states">
              <h2 id="states" className="text-2xl font-bold text-foreground md:text-3xl">Family support by western state</h2>
              <p className="mt-3 text-muted-foreground">
                Each page covers family support for that state and its larger cities. All of it is remote: Sober Helpline has no local offices.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {westernStates.map((state) => (
                  <Card key={state.name}><CardContent className="p-5">
                    <h3 className="flex items-center gap-2 font-semibold text-foreground">
                      <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                      <Link to={state.to} className="hover:underline">{state.name} family support</Link>
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {state.cities.map(([city, to], index) => (
                        <span key={to}>
                          {index > 0 && ", "}
                          <Link to={to} className="text-primary hover:underline">{city}</Link>
                        </span>
                      ))}
                    </p>
                  </CardContent></Card>
                ))}
              </div>
              <p className="mt-6 text-muted-foreground">
                Families in British Columbia, Alberta, Saskatchewan and Manitoba can use the <Link to="/addiction-intervention-western-canada" className="font-semibold text-primary underline underline-offset-4">Western Canada intervention help</Link> page. For other large U.S. cities, see <Link to="/addiction-intervention-by-city" className="font-semibold text-primary underline underline-offset-4">family support by city</Link>.
              </p>
            </section>

            <section className="mt-12" aria-labelledby="faq">
              <h2 id="faq" className="text-2xl font-bold text-foreground md:text-3xl">Common questions</h2>
              <div className="mt-6 space-y-6">
                {faqItems.map((item) => (
                  <div key={item.question}>
                    <h3 className="font-semibold text-foreground">{item.question}</h3>
                    <p className="mt-2 text-muted-foreground">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <p className="mt-10 text-sm text-muted-foreground">
              This page describes remote family support and how in-person interventions are arranged. It does not promise local staff in any city or a particular outcome.
            </p>
          </div>
        </div>
        <AfterHoursSafetyStrip source="western_us_intervention" />
      </div>
    </>
  );
}
