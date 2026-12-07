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
  description: "Family support and intervention coaching for families in Reno, Nevada affected by addiction.",
  url: "https://soberhelpline.com/nevada/reno",
  telephone: "+14582988008",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Reno",
    addressRegion: "NV",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "City",
    name: "Reno",
  },
};

const otherCities = [
  { name: "Las Vegas", slug: "las-vegas" },
  { name: "Henderson", slug: "henderson" },
];

export default function NevadaRenoFamilySupport() {
  return (
    <>
      <SEOHead
        title="Family Support for Addiction in Reno, Nevada | Sober Helpline"
        description="Families in Reno struggling with a loved one's addiction get expert support from Sober Helpline. Free Family Squares every Monday 7:00 PM Pacific. (458) 298-8008."
        jsonLd={localBusinessSchema}
      />

      <div className="min-h-screen bg-background">

        {/* Breadcrumb */}
        <nav className="container max-w-4xl mx-auto px-4 py-3 text-sm text-muted-foreground">
          <ol className="flex items-center gap-2 flex-wrap">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <ChevronRight className="h-3 w-3" />
            <li><Link to="/nevada-family-support" className="hover:text-primary">Nevada Family Support</Link></li>
            <ChevronRight className="h-3 w-3" />
            <li className="text-foreground font-medium">Reno</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-12 md:py-16">
          <div className="container max-w-4xl mx-auto px-4">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
              <MapPin className="h-3.5 w-3.5" />
              Reno, Nevada — Washoe County
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-logo-blue mb-5 leading-tight">
              Addiction Family Support in Reno, Nevada
            </h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
              Reno — the "Biggest Little City in the World" — carries its own unique addiction burden. 
              Washoe County struggles with meth and alcohol use fueled by the casino economy and geographic 
              isolation from California's larger treatment infrastructure. With ~270,000 residents and limited 
              specialized resources, Reno families often feel stuck with nowhere to turn. Sober Helpline brings 
              expert support directly to Northern Nevada families.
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

        {/* Reno Context */}
        <section className="py-10">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-logo-blue mb-4">
              Reno's Addiction Crisis &amp; What Families Face
            </h2>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="text-center">
                <CardContent className="p-5">
                  <div className="text-3xl font-bold text-primary mb-1">Meth</div>
                  <div className="text-sm text-muted-foreground">Methamphetamine use is a persistent crisis in Washoe County, fueled by trafficking routes and economic instability</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-5">
                  <div className="text-3xl font-bold text-primary mb-1">Isolated</div>
                  <div className="text-sm text-muted-foreground">Reno is geographically cut off from California's larger treatment network — options here are limited</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-5">
                  <div className="text-3xl font-bold text-primary mb-1">Casino</div>
                  <div className="text-sm text-muted-foreground">The gambling economy normalizes alcohol use — making it hard for families to identify when things have crossed the line</div>
                </CardContent>
              </Card>
            </div>
            <p className="text-muted-foreground text-sm">
              Reno families face a "perfect storm" — a city with substance use culturally embedded, limited 
              specialized treatment options compared to urban California, and a workforce that cycles through 
              the hospitality industry. Sober Helpline's virtual coaching and Family Squares bring expert support 
              directly to Northern Nevada families wherever they are.
            </p>
          </div>
        </section>

        {/* Local Resources */}
        <section className="py-10 bg-muted/40">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-logo-blue mb-6">
              Reno Local Addiction Family Resources
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base text-logo-blue flex items-center gap-2">
                    <Heart className="h-4 w-4 text-primary" />
                    Renown Health
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">
                    Northern Nevada's largest healthcare system providing behavioral health services, 
                    detox referrals, and addiction-related medical care for Reno and Washoe County residents.
                  </p>
                  <a href="https://www.renown.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary text-sm hover:underline">
                    renown.org <ExternalLink className="h-3 w-3" />
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base text-logo-blue flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    Northern Nevada Adult Mental Health Services (NNAMHS)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">
                    State-operated behavioral health facility in Reno offering crisis stabilization, 
                    inpatient psychiatric care, and substance use services for Northern Nevada residents.
                  </p>
                  <a href="https://dpbh.nv.gov/Programs/ClinicalMHS/Northern_Nevada_Adult_Mental_Health_Services/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary text-sm hover:underline">
                    dpbh.nv.gov <ExternalLink className="h-3 w-3" />
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base text-logo-blue flex items-center gap-2">
                    <Heart className="h-4 w-4 text-primary" />
                    Step2
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">
                    Reno-based substance use treatment provider offering residential and transitional 
                    programs for adults in Washoe County, including family support resources.
                  </p>
                  <a href="https://www.step2nv.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary text-sm hover:underline">
                    step2nv.org <ExternalLink className="h-3 w-3" />
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base text-logo-blue flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    Bristlecone Family Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">
                    Northern Nevada organization providing family-centered behavioral health services, 
                    including substance use counseling and family support programs in Reno.
                  </p>
                  <a href="https://www.bristleconefamily.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary text-sm hover:underline">
                    bristleconefamily.org <ExternalLink className="h-3 w-3" />
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Family Squares */}
        <section className="py-10">
          <div className="container max-w-4xl mx-auto px-4">
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-3">
                      <Calendar className="h-3.5 w-3.5" />
                      Every Monday — 7:00 PM Pacific
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-logo-blue mb-3">
                      Free Family Squares Zoom
                    </h2>
                    <p className="text-muted-foreground text-sm mb-4">
                      Reno families join families from across Nevada every Monday for free, 
                      judgment-free support. Led by certified interventionist Matt Brown — no treatment center 
                      names, no sales pressure, no agenda except helping your family.
                    </p>
                    <ul className="space-y-2 mb-4">
                      {[
                        "100% free — no membership required",
                        "Ask questions, share your situation, get real answers",
                        "Connect with other Northern Nevada families",
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link to="/monday-zoom-registration">
                      <Button className="gap-2">
                        <Calendar className="h-4 w-4" />
                        Reserve Your Spot
                      </Button>
                    </Link>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-bold text-primary mb-2">FREE</div>
                    <div className="text-muted-foreground text-sm">Every Monday at 7:00 PM Pacific</div>
                    <div className="mt-4 text-sm text-muted-foreground">
                      Questions? Call us directly:
                    </div>
                    <a href="tel:4582988008" className="text-primary font-semibold text-lg hover:underline">
                      (458) 298-8008
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Coaching */}
        <section className="py-10 bg-muted/40">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-logo-blue mb-4">
              One-on-One Intervention Coaching for Reno Families
            </h2>
            <p className="text-muted-foreground mb-6">
              When a support group isn't enough, hourly coaching with a certified interventionist gives Reno families 
              a concrete plan. We help you identify enabling patterns, set real boundaries with consequences, and prepare 
              for the conversations that matter most — without requiring expensive in-person teams.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <ul className="space-y-3">
                {[
                  "Personalized strategy for your family situation",
                  "CRAFT-based communication coaching",
                  "Boundary planning with real follow-through",
                  "Available by phone or video — anywhere in Reno or Washoe County",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3">
                <Link to="/family-coaching">
                  <Button size="lg" className="w-full gap-2">
                    <Phone className="h-4 w-4" />
                    Schedule Coaching
                  </Button>
                </Link>
                <a href="tel:4582988008">
                  <Button size="lg" variant="outline" className="w-full gap-2">
                    <Phone className="h-4 w-4" />
                    Call (458) 298-8008
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Other Cities */}
        <section className="py-10">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-xl font-bold text-logo-blue mb-4">Other Nevada Cities</h2>
            <div className="grid grid-cols-2 gap-3 max-w-xs">
              {otherCities.map((city) => (
                <Link
                  key={city.slug}
                  to={`/nevada/${city.slug}`}
                  className="block text-center p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  {city.name}
                </Link>
              ))}
            </div>
            <div className="mt-4">
              <Link to="/nevada-family-support" className="text-primary text-sm hover:underline inline-flex items-center gap-1">
                ← Back to Nevada Family Support
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-10 bg-primary/5 border-t border-primary/10">
          <div className="container max-w-3xl mx-auto px-4 text-center">
            <Heart className="h-8 w-8 text-primary mx-auto mb-3" />
            <h2 className="text-xl md:text-2xl font-bold text-logo-blue mb-2">
              Reno Families: You Don't Have to Do This Alone
            </h2>
            <p className="text-muted-foreground mb-5 max-w-xl mx-auto text-sm">
              Whether you're in crisis or just starting to recognize the problem, Sober Helpline is here. 
              Free Family Squares meeting every Monday. Private coaching by appointment.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/monday-zoom-registration">
                <Button className="gap-2">
                  <Calendar className="h-4 w-4" />
                  Join Free Family Squares
                </Button>
              </Link>
              <a href="tel:4582988008">
                <Button variant="outline" className="gap-2">
                  <Phone className="h-4 w-4" />
                  (458) 298-8008
                </Button>
              </a>
            </div>
          </div>
        </section>

        <InterventionHelpCallout place="Reno" state="Nevada" />

      </div>
    </>
  );
}
