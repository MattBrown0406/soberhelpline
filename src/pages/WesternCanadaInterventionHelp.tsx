import { Link } from "react-router-dom";
import { ArrowRight, Calendar, ExternalLink, MapPin, PhoneCall } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import AfterHoursSafetyStrip from "@/components/AfterHoursSafetyStrip";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trackConversionEvent, trackPhoneClick } from "@/lib/conversionTracking";
import { freedomBridgeUrl } from "@/lib/freedomBridge";
import { mattBrownPersonSchema } from "@/lib/mattBrownSchema";
import { citiesInRegion, locationPagesForHub, westernCanadaMeetingTimes } from "@/data/locationPages";

const PAGE_URL = "https://soberhelpline.com/addiction-intervention-western-canada";

const provinces = locationPagesForHub("western-canada").filter((page) => page.kind === "region");

const faqItems = [
  {
    question: "Can Canadian families use Sober Helpline?",
    answer:
      "Yes. Family Squares is a free family meeting on Zoom every Monday at 7:00 PM in Bend, Oregon, and families join from British Columbia, Alberta, Saskatchewan and Manitoba. Private coaching and intervention planning happen by phone and video.",
  },
  {
    question: "Who leads the coaching and intervention planning?",
    answer:
      "Matt Brown, a Certified Intervention Professional (CIP) based in Oregon with more than 20 years of experience helping families of people with addiction.",
  },
  {
    question: "Can you hold an in-person intervention in Canada?",
    answer:
      "In-person interventions are arranged through Freedom Interventions. Ask them directly whether they can travel to your community; availability in Canada is not guaranteed. Planning by phone and video is available anywhere.",
  },
  {
    question: "How is this different from provincial addiction services?",
    answer:
      "Provincial services provide treatment. Sober Helpline helps the family: understanding addiction, stopping enabling, choosing among treatment options, and planning how to ask a loved one to accept help. Many families use both.",
  },
  {
    question: "What should we do in an emergency?",
    answer: "If anyone is in immediate danger or may have overdosed, call 911. For a mental health or suicide crisis anywhere in Canada, call or text 9-8-8.",
  },
];

const freedomHref = freedomBridgeUrl({ campaign: "western_canada_intervention", content: "hub" });

export default function WesternCanadaInterventionHelp() {
  return (
    <>
      <SEOHead
        title="Addiction Intervention Help for Western Canada Families | Sober Helpline"
        description="Family addiction support and intervention planning for British Columbia, Alberta, Saskatchewan and Manitoba: free Monday meeting on Zoom and private coaching."
        faqItems={faqItems}
        personJsonLd={mattBrownPersonSchema}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Addiction intervention planning and family support for Western Canada",
            serviceType: "Addiction intervention planning",
            description:
              "Free weekly family support on Zoom, private family coaching and intervention readiness planning by phone and video for families in British Columbia, Alberta, Saskatchewan and Manitoba.",
            provider: { "@type": "Organization", name: "Sober Helpline", url: "https://soberhelpline.com", telephone: "+1-458-298-8008" },
            areaServed: provinces.map((province) => ({
              "@type": "AdministrativeArea",
              name: province.name,
              containedInPlace: { "@type": "Country", name: "Canada" },
            })),
            url: PAGE_URL,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://soberhelpline.com/" },
              { "@type": "ListItem", position: 2, name: "Intervention Help", item: "https://soberhelpline.com/intervention-help" },
              { "@type": "ListItem", position: 3, name: "Western Canada", item: PAGE_URL },
            ],
          },
        ]}
      />

      <div className="min-h-screen bg-background">
        <div className="container py-8 md:py-12">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              <Link to="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link to="/intervention-help" className="hover:underline">Intervention Help</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">Western Canada</span>
            </nav>

            <section>
              <h1 className="text-4xl font-bold tracking-normal text-foreground md:text-5xl">
                Addiction intervention help for families in Western Canada
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                If someone you love has an addiction and you live in British Columbia, Alberta, Saskatchewan or Manitoba, you do not have to work it out alone. Sober Helpline gives Canadian families a free weekly family meeting on Zoom, private coaching by phone or video, and help deciding whether a professional intervention is the right step.
              </p>
              <p className="mt-4 text-muted-foreground">
                It is led by Matt Brown, a Certified Intervention Professional (CIP) based in Oregon with more than 20 years of experience. Sober Helpline is not a treatment centre and takes no referral fees from treatment programs.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" onClick={() => trackConversionEvent("monday_zoom_click", { source: "western_canada_hero" })}>
                  <Link to="/family-squares">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    Join free Family Squares
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" onClick={() => trackConversionEvent("intervention_readiness_click", { source: "western_canada_hero" })}>
                  <Link to="/family-readiness-intensive">
                    Plan an intervention
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <a href="tel:+14582988008" onClick={() => trackPhoneClick("western_canada_hero")}>
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    Call (458) 298-8008
                  </a>
                </Button>
              </div>
            </section>

            <section className="mt-12" aria-labelledby="times">
              <h2 id="times" className="text-2xl font-bold text-foreground md:text-3xl">Family Squares meeting time in your province</h2>
              <p className="mt-3 text-muted-foreground">Family Squares meets every Monday at 7:00 PM in Bend, Oregon on Zoom. It is free and you can listen without speaking.</p>
              <p className="mt-2 text-sm text-muted-foreground">The local start time changes when Oregon changes its clocks. Use the standard-time column from Oregon’s November clock change to its March clock change.</p>
              <table className="mt-5 w-full text-left text-sm">
                <caption className="sr-only">Local Monday start times for Family Squares</caption>
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="py-2 pr-4 font-semibold text-foreground">Province</th>
                    <th scope="col" className="py-2 pr-2 font-semibold text-foreground">Oregon standard time</th>
                    <th scope="col" className="py-2 font-semibold text-foreground">Oregon daylight time</th>
                  </tr>
                </thead>
                <tbody>
                  {westernCanadaMeetingTimes.map(({ code, label, standard, daylight }) => (
                    <tr key={code} className="border-b border-border/60">
                      <th scope="row" className="py-2 pr-3 font-medium text-foreground">{label}</th>
                      <td className="whitespace-nowrap py-2 pr-2 text-muted-foreground">{standard}</td>
                      <td className="whitespace-nowrap py-2 text-muted-foreground">{daylight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-sm text-muted-foreground">Some communities in B.C. and Saskatchewan follow a different time zone. If yours does, convert from 7:00 PM in Bend, Oregon.</p>
            </section>

            <section className="mt-12" aria-labelledby="provinces">
              <h2 id="provinces" className="text-2xl font-bold text-foreground md:text-3xl">Family support by province and city</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {provinces.map((province) => (
                  <Card key={province.path}><CardContent className="p-5">
                    <h3 className="flex items-center gap-2 font-semibold text-foreground">
                      <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                      <Link to={province.path} className="hover:underline">{province.name} family support</Link>
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {citiesInRegion(province.path).map((city, index) => (
                        <span key={city.path}>
                          {index > 0 && ", "}
                          <Link to={city.path} className="text-primary hover:underline">{city.name}</Link>
                        </span>
                      ))}
                    </p>
                  </CardContent></Card>
                ))}
              </div>
            </section>

            <section className="mt-12" aria-labelledby="how">
              <h2 id="how" className="text-2xl font-bold text-foreground md:text-3xl">How intervention help works for Canadian families</h2>
              <ol className="mt-5 list-decimal space-y-3 pl-6 text-muted-foreground">
                <li>Start free at <Link to="/family-squares" className="font-semibold text-primary underline underline-offset-4">Family Squares</Link> on Monday night and learn how other families are handling the same thing.</li>
                <li>Book the <Link to="/family-readiness-intensive" className="font-semibold text-primary underline underline-offset-4">Family Readiness Intensive</Link> to decide whether a formal intervention fits, who should be involved, and which public or private treatment options make sense.</li>
                <li>
                  If the family is ready for a professionally led intervention, ask{" "}
                  <a href={freedomHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4" onClick={() => trackConversionEvent("freedom_interventions_click", { source: "western_canada_steps" })}>
                    Freedom Interventions<ExternalLink className="ml-1 inline h-3 w-3" aria-hidden="true" />
                  </a>{" "}
                  about availability in your community.
                </li>
              </ol>
              <p className="mt-4 text-muted-foreground">
                Read <Link to="/blog/what-to-expect-during-an-intervention" className="font-semibold text-primary underline underline-offset-4">what happens during an addiction intervention</Link>, or start with our <Link to="/family-addiction-education" className="font-semibold text-primary underline underline-offset-4">free family addiction education path</Link>.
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
              Also see <Link to="/addiction-intervention-western-us" className="text-primary hover:underline">intervention help across the western U.S.</Link> and <Link to="/addiction-intervention-by-city" className="text-primary hover:underline">family support by city</Link>. This page describes remote family support; it does not promise local staff or a particular outcome.
            </p>
          </div>
        </div>
        <AfterHoursSafetyStrip source="western_canada_intervention" />
      </div>
    </>
  );
}
