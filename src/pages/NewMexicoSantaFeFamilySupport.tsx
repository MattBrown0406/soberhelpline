import { Link } from "react-router-dom";
import { Phone, Heart, Users, MapPin, Calendar, ChevronRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppLink from "@/components/WhatsAppLink";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEOHead from "@/components/SEOHead";
import InterventionHelpCallout from "@/components/InterventionHelpCallout";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Sober Helpline",
  description: "Family support and intervention coaching for families in Santa Fe, New Mexico affected by addiction.",
  url: "https://soberhelpline.com/new-mexico/santa-fe",
  telephone: "+14582988008",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santa Fe",
    addressRegion: "NM",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "City",
    name: "Santa Fe",
  },
};

const otherCities = [
  { name: "Albuquerque", slug: "albuquerque" },
  { name: "Las Cruces", slug: "las-cruces" },
];

export default function NewMexicoSantaFeFamilySupport() {
  return (
    <>
      <SEOHead
        title="Family Support for Addiction in Santa Fe, New Mexico | Sober Helpline"
        description="Families in Santa Fe struggling with a loved one's addiction get expert support, resources, and guidance from Sober Helpline. Free Family Squares. (458) 298-8008."
        jsonLd={localBusinessSchema}
      />

      <div className="min-h-screen bg-background">

        {/* Breadcrumb */}
        <nav className="container max-w-4xl mx-auto px-4 py-3 text-sm text-muted-foreground">
          <ol className="flex items-center gap-2 flex-wrap">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <ChevronRight className="h-3 w-3" />
            <li><Link to="/new-mexico-family-support" className="hover:text-primary">New Mexico Family Support</Link></li>
            <ChevronRight className="h-3 w-3" />
            <li className="text-foreground font-medium">Santa Fe</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-12 md:py-16">
          <div className="container max-w-4xl mx-auto px-4">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
              <MapPin className="h-3.5 w-3.5" />
              Santa Fe, New Mexico — Santa Fe County
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-logo-blue mb-5 leading-tight">
              Addiction Family Support in Santa Fe, New Mexico
            </h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
              Santa Fe and Santa Fe County — home to approximately 85,000 people — face a quiet but serious addiction crisis.
              As New Mexico's state capital and a hub for art, culture, and tourism, Santa Fe's addiction problem often goes
              unacknowledged. Alcohol and opioids are the primary substances driving harm, and the significant Native American
              population in the region faces disproportionate impact. Families here need support that's as thoughtful as the community they love.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/monday-zoom-registration">
                <Button size="lg" className="gap-2">
                  <Calendar className="h-4 w-4" />
                  Join Free Family Squares — Mondays, 7:00 PM Pacific
                </Button>
              </Link>
              <Link to="/family-coaching">
                <Button size="lg" variant="outline" className="gap-2">
                  <Phone className="h-4 w-4" />
                  Get Coaching
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Santa Fe Context */}
        <section className="py-10 bg-muted/40">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-logo-blue mb-4">Santa Fe's Addiction Landscape</h2>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="text-center">
                <CardContent className="p-5">
                  <div className="text-3xl font-bold text-primary mb-1">~85K</div>
                  <div className="text-sm text-muted-foreground">Santa Fe County population, New Mexico's state capital</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-5">
                  <div className="text-3xl font-bold text-primary mb-1">Alcohol</div>
                  <div className="text-sm text-muted-foreground">Alcohol use disorder rates high among art/tourism community and Native Americans</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-5">
                  <div className="text-3xl font-bold text-primary mb-1">↑ Opioids</div>
                  <div className="text-sm text-muted-foreground">Prescription opioid misuse and fentanyl deaths increasing in Santa Fe County</div>
                </CardContent>
              </Card>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Santa Fe's wealth disparity creates a two-track problem: affluent families may have more access to treatment
              but face denial fueled by reputation concerns; lower-income families — including many Indigenous community members —
              face barriers of access and cultural sensitivity in available programs. The art and tourism economy normalizes
              heavy alcohol use as part of the social fabric. Families need honest guidance navigating this landscape.
            </p>
          </div>
        </section>

        {/* Santa Fe Resources */}
        <section className="py-10">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-logo-blue mb-6">Santa Fe Family Addiction Resources</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-logo-blue text-base">
                    <Users className="h-4 w-4 text-primary" />
                    Christus St. Vincent Regional Medical Center
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    The primary hospital in Santa Fe, Christus St. Vincent provides behavioral health services
                    and can connect families with local addiction treatment resources and crisis care.
                  </p>
                  <a href="https://www.christushealth.org/stvincentregional" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary text-sm hover:underline">
                    christushealth.org <ExternalLink className="h-3 w-3" />
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-logo-blue text-base">
                    <Users className="h-4 w-4 text-primary" />
                    La Familia Medical Center
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    A federally qualified health center in Santa Fe providing integrated medical and behavioral
                    health services, including substance use treatment with sliding-scale fees.
                  </p>
                  <a href="https://www.lafamilia.org" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary text-sm hover:underline">
                    lafamilia.org <ExternalLink className="h-3 w-3" />
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-logo-blue text-base">
                    <Users className="h-4 w-4 text-primary" />
                    Santa Fe County Adult Behavioral Health
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    Santa Fe County provides behavioral health services including substance use disorder
                    treatment, crisis intervention, and referral services for county residents.
                  </p>
                  <a href="https://www.santafecountynm.gov/community_services/behavioral_health" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary text-sm hover:underline">
                    santafecountynm.gov <ExternalLink className="h-3 w-3" />
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-logo-blue text-base">
                    <Users className="h-4 w-4 text-primary" />
                    Zia Recovery Center
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    A recovery-focused organization serving Santa Fe and surrounding areas with substance
                    use treatment, peer support, and recovery community services.
                  </p>
                  <a href="https://nmhealth.org" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary text-sm hover:underline">
                    nmhealth.org <ExternalLink className="h-3 w-3" />
                  </a>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-logo-blue text-base">
                    <Phone className="h-4 w-4 text-primary" />
                    988 Suicide &amp; Crisis Lifeline — 24/7
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    Call or text 988 for mental health and substance use emergencies in Santa Fe. Free, confidential,
                    24/7. In New Mexico, 988 connects you to the New Mexico Crisis and Access Line.
                    SAMHSA National Helpline also available: 1-800-662-4357.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <a href="tel:988"
                      className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline">
                      <Phone className="h-4 w-4" />
                      Call 988
                    </a>
                    <a href="sms:988"
                      className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline">
                      Text 988
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Sober Helpline CTA */}
        <section className="py-10 bg-primary/5 border-y border-primary/10">
          <div className="container max-w-4xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold text-logo-blue mb-4">
                  Free Family Squares Zoom
                </h2>
                <p className="text-muted-foreground mb-4">
                  Every Monday at 7:00 PM Pacific, Santa Fe families join a free Zoom call led by Matt Brown —
                  a certified interventionist with 20+ years of experience. No judgment, no sales pitch.
                </p>
                <ul className="space-y-2 mb-6">
                  {[
                    "Free — no cost, no commitment",
                    "Anonymous — share what you're comfortable with",
                    "No treatment center referrals or sales pressure",
                    "Led by a certified interventionist",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/monday-zoom-registration">
                    <Button size="lg" className="gap-2">
                      <Calendar className="h-4 w-4" />
                      Register for Family Squares
                    </Button>
                  </Link>
                  <a href="tel:4582988008">
                    <Button size="lg" variant="outline" className="gap-2">
                      <Phone className="h-4 w-4" />
                      (458) 298-8008
                    </Button>
                  </a>
                </div>
              </div>
              <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                <Heart className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold text-logo-blue mb-2">Need More Than a Group?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Hourly one-on-one coaching with a certified interventionist. Create a real plan,
                  set boundaries that work, and stop letting addiction run your family.
                </p>
                <Link to="/family-coaching">
                  <Button className="w-full gap-2">
                    <Phone className="h-4 w-4" />
                    Schedule Coaching Session
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Other NM Cities */}
        <section className="py-10 bg-muted/40">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-xl font-bold text-logo-blue mb-4">Other New Mexico Cities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherCities.map((city) => (
                <Link key={city.slug} to={`/new-mexico/${city.slug}`} className="block group">
                  <Card className="hover:border-primary/50 hover:shadow-md transition-all">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span className="font-medium text-logo-blue group-hover:text-primary transition-colors">{city.name}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="mt-4">
              <Link to="/new-mexico-family-support" className="text-primary text-sm hover:underline">
                ← Back to New Mexico Family Support
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-10 bg-primary/5 border-t border-primary/10">
          <div className="container max-w-3xl mx-auto px-4 text-center">
            <Heart className="h-10 w-10 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-logo-blue mb-3">Santa Fe Families: Help Is Here</h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              You don't have to wait for a crisis. You don't have to figure this out alone.
              Real support is available right now.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/monday-zoom-registration">
                <Button size="lg" className="gap-2">
                  <Calendar className="h-4 w-4" />
                  Join Free Family Squares
                </Button>
              </Link>
              <a href="tel:4582988008">
                <Button size="lg" variant="outline" className="gap-2">
                  <Phone className="h-4 w-4" />
                  Call (458) 298-8008
                </Button>
              </a>
            <WhatsAppLink source="new_mexico_santa_fe_cta_1" variant="button" />
            </div>
          </div>
        </section>

        <InterventionHelpCallout place="Santa Fe" state="New Mexico" />

      </div>
    </>
  );
}
