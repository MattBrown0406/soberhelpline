import { Link } from "react-router-dom";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import AfterHoursSafetyStrip from "@/components/AfterHoursSafetyStrip";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trackConversionEvent } from "@/lib/conversionTracking";
import { mattBrownPersonSchema } from "@/lib/mattBrownSchema";
import { citiesInRegion, locationPages } from "@/data/locationPages";

const PAGE_URL = "https://soberhelpline.com/addiction-intervention-by-city";

type Group = { name: string; to: string; cities: Array<[string, string]> };

// State pages that existed before the data-driven location pages. Every one is
// remote family support, not a local office.
const establishedStates: Group[] = [
  { name: "Washington", to: "/washington-family-support", cities: [["Seattle", "/washington/seattle"], ["Tacoma", "/washington/tacoma"], ["Spokane", "/washington/spokane"], ["Bellevue", "/washington/bellevue"], ["Everett", "/washington/everett"], ["Olympia", "/washington/olympia"], ["Vancouver, WA", "/washington/vancouver"]] },
  { name: "Oregon", to: "/oregon-family-support", cities: [["Portland", "/oregon/portland"], ["Salem", "/oregon/salem"], ["Eugene", "/oregon/eugene"], ["Bend", "/oregon/bend"], ["Medford", "/oregon/medford"], ["Gresham", "/oregon/gresham"], ["Hillsboro", "/oregon/hillsboro"]] },
  { name: "California", to: "/california-family-support", cities: [["Sacramento", "/california/sacramento"], ["San Francisco", "/california/san-francisco"], ["Oakland", "/california/oakland"], ["San Jose", "/california/san-jose"], ["Los Angeles", "/california/los-angeles"], ["Long Beach", "/california/long-beach"], ["Orange County", "/california/orange-county"]] },
  { name: "Idaho", to: "/idaho-family-support", cities: [["Boise", "/idaho/boise"], ["Nampa", "/idaho/nampa"], ["Meridian", "/idaho/meridian"]] },
  { name: "Nevada", to: "/nevada-family-support", cities: [["Las Vegas", "/nevada/las-vegas"], ["Henderson", "/nevada/henderson"], ["Reno", "/nevada/reno"]] },
  { name: "Arizona", to: "/arizona-family-support", cities: [["Phoenix", "/arizona/phoenix"], ["Tucson", "/arizona/tucson"], ["Scottsdale", "/arizona/scottsdale"]] },
  { name: "Utah", to: "/utah-family-support", cities: [["Salt Lake City", "/utah/salt-lake-city"], ["Provo", "/utah/provo"], ["Ogden", "/utah/ogden"]] },
  { name: "Colorado", to: "/colorado-family-support", cities: [["Denver", "/colorado/denver"], ["Colorado Springs", "/colorado/colorado-springs"], ["Fort Collins", "/colorado/fort-collins"]] },
  { name: "New Mexico", to: "/new-mexico-family-support", cities: [["Albuquerque", "/new-mexico/albuquerque"], ["Santa Fe", "/new-mexico/santa-fe"], ["Las Cruces", "/new-mexico/las-cruces"]] },
  { name: "Texas", to: "/texas-family-support", cities: [["Houston", "/texas/houston"], ["Dallas", "/texas/dallas"], ["Austin", "/texas/austin"], ["San Antonio", "/texas/san-antonio"]] },
];

// Newer western cities in states that already have a page.
const extraWesternCities = locationPages.filter((page) => page.kind === "city" && page.hub === "western-us" && !locationPages.some((region) => region.path === page.regionPath));
for (const city of extraWesternCities) {
  establishedStates.find((state) => state.to === city.regionPath)?.cities.push([city.name, city.path]);
}

const newRegions: Group[] = locationPages
  .filter((page) => page.kind === "region")
  .map((region) => ({ name: region.name, to: region.path, cities: citiesInRegion(region.path).map((city) => [city.name, city.path] as [string, string]) }));

const westernUs = [...establishedStates.filter((state) => state.name !== "Texas"), ...newRegions.filter((region) => locationPages.find((page) => page.path === region.to)?.country === "US")];
const westernCanada = newRegions.filter((region) => locationPages.find((page) => page.path === region.to)?.country === "CA");
const metros = locationPages.filter((page) => page.hub === "us-cities");
const texas = establishedStates.find((state) => state.name === "Texas")!;

const faqItems = [
  {
    question: "Does Sober Helpline help families outside the West?",
    answer:
      "Yes. Family Squares, the free Monday family meeting, is on Zoom, and private coaching and intervention planning happen by phone and video, so families join from across the U.S. and Canada. In-person interventions are arranged through Freedom Interventions, which works with families nationwide.",
  },
  {
    question: "What time is Family Squares where I live?",
    answer:
      "Family Squares is every Monday at 7:00 PM Pacific: 8:00 PM Mountain, 9:00 PM Central and 10:00 PM Eastern. Each city page lists the local time.",
  },
  {
    question: "Does Sober Helpline have local offices?",
    answer: "No. Everything is remote. Sober Helpline is not a treatment center and takes no referral fees from treatment programs.",
  },
];

function GroupCard({ group }: { group: Group }) {
  return (
    <Card><CardContent className="p-5">
      <h3 className="flex items-center gap-2 font-semibold text-foreground">
        <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
        <Link to={group.to} className="hover:underline">{group.name}</Link>
      </h3>
      {group.cities.length > 0 && (
        <p className="mt-2 text-sm text-muted-foreground">
          {group.cities.map(([city, to], index) => (
            <span key={to}>
              {index > 0 && ", "}
              <Link to={to} className="text-primary hover:underline">{city}</Link>
            </span>
          ))}
        </p>
      )}
    </CardContent></Card>
  );
}

export default function InterventionByCity() {
  return (
    <>
      <SEOHead
        title="Addiction Intervention & Family Support by City | Sober Helpline"
        description="Find family addiction support and intervention planning for your city in the U.S. and Western Canada: free Monday Family Squares on Zoom and private coaching."
        faqItems={faqItems}
        personJsonLd={mattBrownPersonSchema}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Addiction intervention and family support by city",
            url: PAGE_URL,
            about: "Family addiction support and intervention planning",
            publisher: { "@type": "Organization", name: "Sober Helpline", url: "https://soberhelpline.com" },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://soberhelpline.com/" },
              { "@type": "ListItem", position: 2, name: "Intervention Help", item: "https://soberhelpline.com/intervention-help" },
              { "@type": "ListItem", position: 3, name: "Families by city", item: PAGE_URL },
            ],
          },
        ]}
      />

      <div className="min-h-screen bg-background">
        <div className="container py-8 md:py-12">
          <div className="mx-auto max-w-5xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              <Link to="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link to="/intervention-help" className="hover:underline">Intervention Help</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">Families by city</span>
            </nav>

            <h1 className="text-4xl font-bold tracking-normal text-foreground md:text-5xl">Addiction intervention and family support by city</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Wherever you live, you can get help with a loved one's addiction from home. Every page below explains how families in that city or state can join the free Monday Family Squares meeting on Zoom, get private coaching by phone or video with certified interventionist Matt Brown, and plan an intervention when a loved one keeps refusing help.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" onClick={() => trackConversionEvent("monday_zoom_click", { source: "by_city_hero" })}>
                <Link to="/family-squares"><Calendar className="h-4 w-4" aria-hidden="true" />Join free Family Squares</Link>
              </Button>
              <Button asChild size="lg" variant="outline" onClick={() => trackConversionEvent("intervention_readiness_click", { source: "by_city_hero" })}>
                <Link to="/family-readiness-intensive">Plan an intervention<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </Button>
            </div>

            <section className="mt-12" aria-labelledby="west">
              <h2 id="west" className="text-2xl font-bold text-foreground md:text-3xl">Western United States</h2>
              <p className="mt-2 text-muted-foreground">
                See also <Link to="/addiction-intervention-western-us" className="text-primary hover:underline">intervention help across the western U.S.</Link>
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {westernUs.map((group) => <GroupCard key={group.to} group={group} />)}
              </div>
            </section>

            <section className="mt-12" aria-labelledby="canada">
              <h2 id="canada" className="text-2xl font-bold text-foreground md:text-3xl">Western Canada</h2>
              <p className="mt-2 text-muted-foreground">
                See also <Link to="/addiction-intervention-western-canada" className="text-primary hover:underline">intervention help for Western Canada families</Link>
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {westernCanada.map((group) => <GroupCard key={group.to} group={group} />)}
              </div>
            </section>

            <section className="mt-12" aria-labelledby="metros">
              <h2 id="metros" className="text-2xl font-bold text-foreground md:text-3xl">Major U.S. cities</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <GroupCard group={texas} />
                {metros.map((city) => (
                  <Link key={city.path} to={city.path} className="flex items-center gap-2 rounded-lg border border-border p-4 font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5">
                    <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                    {city.name}, {city.regionAbbr}
                  </Link>
                ))}
              </div>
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
              Don't see your city? The same help is available anywhere by phone, video and Zoom. Start with the <Link to="/intervention-help" className="text-primary hover:underline">intervention help guide</Link>.
            </p>
          </div>
        </div>
        <AfterHoursSafetyStrip source="by_city_hub" />
      </div>
    </>
  );
}
