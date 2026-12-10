import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, Calendar, CheckCircle2, PhoneCall, XCircle } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import AfterHoursSafetyStrip from "@/components/AfterHoursSafetyStrip";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trackConversionEvent, trackPhoneClick } from "@/lib/conversionTracking";
import { mattBrownPersonSchema } from "@/lib/mattBrownSchema";

const PAGE_URL = "https://soberhelpline.com/help-for-families-of-alcoholics";
const UPDATED = "2026-12-10";

// The 11 DSM-5 criteria for alcohol use disorder, in the plain-language form
// the NIAAA uses for families.
const audSigns = [
  "Drinks more, or for longer, than they meant to.",
  "Has tried to cut down or stop and could not.",
  "Spends a lot of time drinking, getting alcohol, or recovering from it.",
  "Has strong cravings or urges to drink.",
  "Drinking gets in the way of work, school or home responsibilities.",
  "Keeps drinking even though it is causing trouble with family or friends.",
  "Has given up activities they cared about in order to drink.",
  "Drinks in situations that are physically dangerous, such as driving.",
  "Keeps drinking despite depression, anxiety, health problems or blackouts.",
  "Needs more alcohol to get the same effect (tolerance).",
  "Has withdrawal symptoms such as shaking, sweating, nausea, anxiety or trouble sleeping when the alcohol wears off.",
];

const helpSteps = [
  {
    name: "Learn how alcohol use disorder works",
    text: "Alcohol use disorder is a medical condition, not a lack of love or willpower. Understanding cravings, tolerance and denial helps you respond with a plan instead of panic.",
  },
  {
    name: "Stop protecting the drinking from its consequences",
    text: "Stop calling in sick for them, covering bills the drinking created, cleaning up, or explaining it away to others. Keep loving the person; stop cushioning the drinking.",
  },
  {
    name: "Talk when they are sober, calm and specific",
    text: "Pick a sober moment. Describe what you have seen and how it affects you, using I statements. Skip labels like alcoholic and skip the lecture. Ask one clear question, such as whether they would see a doctor with you.",
  },
  {
    name: "Reward sober time and use CRAFT",
    text: "Community Reinforcement and Family Training (CRAFT) teaches families to make sober time more rewarding and to step back when drinking happens. In research, it helped more families get a loved one into treatment than confrontational approaches or referral to support groups alone.",
  },
  {
    name: "Set boundaries you will actually keep",
    text: "A boundary is what you will do, not what they must do: I will not ride with you after you have been drinking. I will not give you money. Decide the consequence before you say it, and follow through.",
  },
  {
    name: "Get support for yourself",
    text: "Families who get their own support stay steadier and make better decisions. Try Al-Anon, a therapist who understands addiction, or Sober Helpline's free Monday Family Squares meeting.",
  },
  {
    name: "Plan treatment, and an intervention if needed",
    text: "Have treatment options ready before you ask, starting with a medical assessment because alcohol withdrawal can be dangerous. If your loved one keeps refusing help, a planned intervention led by a professional can help the family ask in a way that is hard to dismiss.",
  },
];

const avoid = [
  "Pouring out bottles or hiding alcohol. It rarely changes anything and usually starts a fight.",
  "Arguing or trying to reason with someone who is drunk.",
  "Making threats you will not carry out. Each one teaches them your words do not mean much.",
  "Waiting for rock bottom. For many people, rock bottom is a crash, an arrest, a lost job, or worse.",
  "Covering for them with an employer, family members or the kids.",
];

const faqItems = [
  {
    question: "How do you help an alcoholic who does not want help?",
    answer:
      "You cannot force them to want it, but you can change what happens around the drinking. Stop shielding them from its consequences, reward sober time, talk calmly when they are sober, set boundaries you will keep, and get support for yourself. If they keep refusing and the risk is rising, a professionally planned intervention can help the family ask for treatment together.",
  },
  {
    question: "Is it dangerous for an alcoholic to stop drinking suddenly?",
    answer:
      "It can be. Someone who drinks heavily every day can have serious withdrawal, including seizures and delirium tremens, which can be life-threatening. Before a heavy daily drinker stops, talk to a doctor about medical detox. If someone has a seizure, hallucinations or severe confusion while withdrawing, call 911.",
  },
  {
    question: "Can you force an alcoholic into treatment?",
    answer:
      "Usually not for an adult. Some states and provinces have narrow court processes for involuntary treatment, but most families get a loved one into treatment through a voluntary yes, often after a planned intervention with treatment arranged in advance.",
  },
  {
    question: "Are there medications for alcoholism?",
    answer:
      "Yes. Naltrexone, acamprosate and disulfiram are approved by the U.S. Food and Drug Administration to treat alcohol use disorder. They work best alongside counseling or support, and a doctor decides whether they are right for your loved one.",
  },
  {
    question: "Is AA the only option?",
    answer:
      "No. Alcoholics Anonymous helps many people, and so do SMART Recovery, faith-based programs, therapy, medication and structured treatment. The best fit depends on the person. Our guide to alternatives to AA compares the options.",
  },
  {
    question: "Should I stop drinking around my loved one?",
    answer:
      "In early recovery it helps a lot to keep alcohol out of the home and avoid drinking in front of them. Before treatment, your own drinking is your decision, but many families find it easier to set boundaries when they are not drinking either.",
  },
  {
    question: "Where can I get support as a family member?",
    answer:
      "Sober Helpline runs Family Squares, a free family meeting on Zoom every Monday at 7:00 PM Pacific. Al-Anon Family Groups has free meetings in person and online across the U.S. and Canada. Private family coaching is also available by phone or video.",
  },
];

const readNext = [
  { to: "/blog/how-to-talk-to-someone-about-their-drinking", label: "How to talk to someone about their drinking before it becomes a crisis" },
  { to: "/blog/high-functioning-addiction-family-guide", label: "High-functioning addiction: when they seem fine" },
  { to: "/blog/alcohol-blackouts-explained-family-guide", label: "Alcohol blackouts explained" },
  { to: "/blog/can-an-alcoholic-drink-moderately-again", label: "Can an alcoholic ever drink moderately again?" },
  { to: "/blog/what-is-medical-detox-family-guide", label: "What is medical detox?" },
  { to: "/blog/alternatives-to-aa-recovery-programs-family-guide", label: "Alternatives to AA" },
  { to: "/blog/coping-with-an-addicted-spouse", label: "Coping with an addicted spouse" },
  { to: "/blog/alcoholism-in-the-home-why-children-adapt-long-before-adults-notice", label: "Alcoholism in the home: what children notice" },
  { to: "/blog/first-al-anon-meeting-what-to-expect", label: "What to expect at your first Al-Anon meeting" },
];

const linkClass = "font-semibold text-primary underline underline-offset-4";

export default function HelpForFamiliesOfAlcoholics() {
  return (
    <>
      <SEOHead
        title="How to Help an Alcoholic: A Guide for Families | Sober Helpline"
        description="How to help a family member with alcoholism: signs of alcohol use disorder, what helps, what backfires, treatment options, and when to plan an intervention."
        type="article"
        article={{ publishedTime: UPDATED, modifiedTime: UPDATED, author: "Matt Brown", section: "Alcohol" }}
        faqItems={faqItems}
        howToSteps={helpSteps}
        howToName="How to help a family member with alcoholism"
        howToDescription="Seven steps families can take when someone they love drinks too much."
        speakableSelectors={["#short-answer"]}
        personJsonLd={mattBrownPersonSchema}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "How to help a family member with alcoholism",
            description: "A family guide to alcohol use disorder: signs, what helps, what backfires, treatment options and intervention.",
            author: { "@type": "Person", name: "Matt Brown", url: "https://soberhelpline.com/about", jobTitle: "Certified Intervention Professional" },
            publisher: { "@type": "Organization", name: "Sober Helpline", url: "https://soberhelpline.com", logo: { "@type": "ImageObject", url: "https://soberhelpline.com/og-image.png" } },
            datePublished: UPDATED,
            dateModified: UPDATED,
            mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
            about: { "@type": "MedicalCondition", name: "Alcohol use disorder", alternateName: ["Alcoholism", "Alcohol addiction"] },
            isAccessibleForFree: true,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://soberhelpline.com/" },
              { "@type": "ListItem", position: 2, name: "Family Addiction Education", item: "https://soberhelpline.com/family-addiction-education" },
              { "@type": "ListItem", position: 3, name: "Help for families of alcoholics", item: PAGE_URL },
            ],
          },
        ]}
      />

      <div className="min-h-screen bg-background">
        <div className="container py-8 md:py-12">
          <article className="mx-auto max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
              <Link to="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link to="/family-addiction-education" className="hover:underline">Family Addiction Education</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">Help for families of alcoholics</span>
            </nav>

            <h1 className="text-4xl font-bold tracking-normal text-foreground md:text-5xl">How to help a family member with alcoholism</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              By Matt Brown, Certified Intervention Professional (CIP) · Updated December 10, 2026
            </p>

            <div id="short-answer" className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-5">
              <h2 className="text-lg font-semibold text-foreground">The short answer</h2>
              <p className="mt-2 text-muted-foreground">
                You cannot make someone stop drinking, but your family can change what happens around the drinking. Learn how alcohol use disorder works, stop protecting the drinking from its consequences, talk when your loved one is sober, reward sober time, set boundaries you will keep, and get support for yourself. Because alcohol withdrawal can be dangerous, line up a medical assessment before a heavy daily drinker stops. If they keep refusing help, a professionally planned intervention gives the family a way to ask together.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" onClick={() => trackConversionEvent("monday_zoom_click", { source: "alcoholism_guide_hero" })}>
                <Link to="/family-squares"><Calendar className="h-4 w-4" aria-hidden="true" />Free Monday family meeting</Link>
              </Button>
              <Button asChild size="lg" variant="outline" onClick={() => trackConversionEvent("coaching_click", { source: "alcoholism_guide_hero" })}>
                <Link to="/family-coaching">Talk to a family coach<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </Button>
            </div>

            <section className="mt-12" aria-labelledby="signs">
              <h2 id="signs" className="text-2xl font-bold text-foreground md:text-3xl">Signs of alcohol use disorder</h2>
              <p className="mt-3 text-muted-foreground">
                Doctors diagnose alcohol use disorder using 11 signs. Two or three in the past year suggest a mild disorder, four or five a moderate one, and six or more a severe one. You do not need a diagnosis to start getting help as a family.
              </p>
              <ul className="mt-5 space-y-2">
                {audSigns.map((sign) => (
                  <li key={sign} className="flex gap-3 text-muted-foreground">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-muted-foreground">
                Many people with a serious drinking problem still go to work and pay their bills. Read <Link to="/blog/why-alcohol-problems-confusing-social-drinking" className={linkClass}>why alcohol problems feel so confusing when drinking is still social</Link> and <Link to="/blog/addiction-signs-loved-one" className={linkClass}>12 signs of addiction in a loved one</Link>.
              </p>
            </section>

            <section className="mt-12" aria-labelledby="withdrawal">
              <Card className="border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/20"><CardContent className="p-5">
                <h2 id="withdrawal" className="flex items-center gap-2 text-xl font-bold text-foreground">
                  <AlertTriangle className="h-5 w-5 text-amber-700" aria-hidden="true" />
                  Alcohol withdrawal can be dangerous
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Someone who drinks heavily every day can have serious withdrawal within hours to a few days of stopping, including seizures and delirium tremens. Do not push a heavy daily drinker to quit cold turkey on their own. Talk to a doctor about <Link to="/blog/what-is-medical-detox-family-guide" className={linkClass}>medical detox</Link>. If someone has a seizure, hallucinations or severe confusion, call 911.
                </p>
              </CardContent></Card>
            </section>

            <section className="mt-12" aria-labelledby="steps">
              <h2 id="steps" className="text-2xl font-bold text-foreground md:text-3xl">Seven things that help</h2>
              <ol className="mt-6 space-y-4">
                {helpSteps.map((step, index) => (
                  <li key={step.name}>
                    <Card><CardContent className="p-5">
                      <h3 className="font-semibold text-foreground">{index + 1}. {step.name}</h3>
                      <p className="mt-2 text-muted-foreground">{step.text}</p>
                    </CardContent></Card>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-muted-foreground">
                Go deeper: <Link to="/blog/how-to-stop-enabling-addiction" className={linkClass}>how to stop enabling</Link>, <Link to="/blog/how-to-encourage-loved-one-with-addiction" className={linkClass}>using positive reinforcement</Link>, and <Link to="/blog/how-to-set-healthy-boundaries-with-an-addicted-family-member" className={linkClass}>setting healthy boundaries</Link>.
              </p>
            </section>

            <section className="mt-12" aria-labelledby="avoid">
              <h2 id="avoid" className="text-2xl font-bold text-foreground md:text-3xl">What usually backfires</h2>
              <ul className="mt-5 space-y-2">
                {avoid.map((item) => (
                  <li key={item} className="flex gap-3 text-muted-foreground">
                    <XCircle className="mt-1 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-muted-foreground">
                Read <Link to="/blog/why-lecturing-addicted-loved-one-backfires" className={linkClass}>why lecturing backfires, and what to say instead</Link>.
              </p>
            </section>

            <section className="mt-12" aria-labelledby="treatment">
              <h2 id="treatment" className="text-2xl font-bold text-foreground md:text-3xl">Treatment options for alcoholism</h2>
              <ul className="mt-5 list-disc space-y-2 pl-6 text-muted-foreground">
                <li><strong className="text-foreground">Medical detox</strong> to withdraw safely under medical care.</li>
                <li><strong className="text-foreground">Residential or inpatient treatment</strong> for people who need a structured, round-the-clock setting.</li>
                <li><strong className="text-foreground">Partial hospitalization, intensive outpatient and outpatient programs</strong> for people who can live at home while in treatment.</li>
                <li><strong className="text-foreground">Medication</strong>: naltrexone, acamprosate and disulfiram are FDA-approved for alcohol use disorder.</li>
                <li><strong className="text-foreground">Therapy and mutual support</strong>, such as AA, SMART Recovery and counseling.</li>
              </ul>
              <p className="mt-4 text-muted-foreground">
                Read <Link to="/blog/levels-of-care-addiction-treatment" className={linkClass}>how levels of care work</Link> and <Link to="/blog/questions-to-ask-treatment-center" className={linkClass}>questions to ask a treatment center</Link>. Sober Helpline takes no referral fees, so our only interest is helping you choose well.
              </p>
            </section>

            <section className="mt-12" aria-labelledby="intervention">
              <h2 id="intervention" className="text-2xl font-bold text-foreground md:text-3xl">When to consider an intervention</h2>
              <p className="mt-3 text-muted-foreground">
                Consider professional help planning an intervention when your loved one keeps refusing treatment, there has been a DUI or a health scare, children are affected, withdrawal or drunk driving puts someone at risk, or the family is too divided to act. An intervention is not an ambush: it is a planned, loving conversation with treatment already arranged.
              </p>
              <p className="mt-3 text-muted-foreground">
                Start with the <Link to="/intervention-help" className={linkClass}>intervention help guide</Link> or the <Link to="/family-readiness-intensive" className={linkClass}>Family Readiness Intensive</Link>. Families in the <Link to="/addiction-intervention-western-us" className={linkClass}>western U.S.</Link>, <Link to="/addiction-intervention-western-canada" className={linkClass}>Western Canada</Link> and <Link to="/addiction-intervention-by-city" className={linkClass}>cities across the country</Link> can begin by phone or video.
              </p>
              <div className="mt-5">
                <Button asChild variant="outline">
                  <a href="tel:+14582988008" onClick={() => trackPhoneClick("alcoholism_guide_intervention")}><PhoneCall className="h-4 w-4" aria-hidden="true" />Call (458) 298-8008</a>
                </Button>
              </div>
            </section>

            <section className="mt-12" aria-labelledby="faq">
              <h2 id="faq" className="text-2xl font-bold text-foreground md:text-3xl">Questions families ask about alcoholism</h2>
              <div className="mt-6 space-y-6">
                {faqItems.map((item) => (
                  <div key={item.question}>
                    <h3 className="font-semibold text-foreground">{item.question}</h3>
                    <p className="mt-2 text-muted-foreground">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-12" aria-labelledby="read-next">
              <h2 id="read-next" className="text-2xl font-bold text-foreground">Keep reading</h2>
              <ul className="mt-4 space-y-2">
                {readNext.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="inline-flex items-center gap-2 text-primary hover:underline">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />{item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <p className="mt-10 text-sm text-muted-foreground">
              This guide is education for families, not medical advice. Talk to a doctor about withdrawal, medication and treatment decisions. Written by Matt Brown, a Certified Intervention Professional with more than 20 years of experience helping families of people with addiction.
            </p>
          </article>
        </div>
        <AfterHoursSafetyStrip source="alcoholism_guide" />
      </div>
    </>
  );
}
