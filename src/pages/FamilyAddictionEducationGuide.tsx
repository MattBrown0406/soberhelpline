import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Calendar } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import AfterHoursSafetyStrip from "@/components/AfterHoursSafetyStrip";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trackConversionEvent } from "@/lib/conversionTracking";
import { mattBrownPersonSchema } from "@/lib/mattBrownSchema";

const PAGE_URL = "https://soberhelpline.com/family-addiction-education";

type Lesson = { to: string; title: string; why: string };
type Module = { id: string; title: string; summary: string; lessons: Lesson[] };

// A public learning path through existing Sober Helpline guides. The members'
// education area (/family-education) stays private; this page is the open
// front door for families searching for addiction education.
const modules: Module[] = [
  {
    id: "understand",
    title: "1. Understand what addiction is",
    summary: "Why your loved one cannot just stop, and why that is not the same as not caring.",
    lessons: [
      { to: "/blog/understanding-addiction-in-families", title: "Why addiction feels so confusing to families", why: "A calm starting point for making sense of what is happening." },
      { to: "/blog/brain-disease-model-of-addiction", title: "The brain disease model of addiction", why: "What changes in the brain, in plain language." },
      { to: "/blog/how-addiction-affects-decision-making-brain", title: "Why your loved one can't think straight about using", why: "How addiction hijacks judgment and priorities." },
      { to: "/blog/stages-of-addiction-family-guide", title: "The stages of addiction", why: "Where your loved one may be, and what each stage calls for." },
      { to: "/blog/addiction-signs-loved-one", title: "12 signs of addiction in a loved one", why: "What to look for, and what to do next." },
      { to: "/blog/high-functioning-addiction-family-guide", title: "High-functioning addiction", why: "When they still go to work and seem fine." },
    ],
  },
  {
    id: "alcohol",
    title: "2. Alcohol and alcoholism",
    summary: "Alcohol is legal and everywhere, which makes a drinking problem harder to name.",
    lessons: [
      { to: "/help-for-families-of-alcoholics", title: "How to help a family member with alcoholism", why: "Our complete family guide to alcohol use disorder." },
      { to: "/blog/why-alcohol-problems-confusing-social-drinking", title: "When drinking is still 'social'", why: "Why alcohol problems are so easy to second-guess." },
      { to: "/blog/how-to-talk-to-someone-about-their-drinking", title: "How to talk to someone about their drinking", why: "A first conversation that does not turn into a fight." },
      { to: "/blog/alcohol-blackouts-explained-family-guide", title: "Alcohol blackouts explained", why: "Why they really may not remember." },
      { to: "/blog/can-an-alcoholic-drink-moderately-again", title: "Can an alcoholic drink moderately again?", why: "What families need to know about moderation." },
    ],
  },
  {
    id: "enabling",
    title: "3. Enabling, boundaries and codependency",
    summary: "The changes the family can make, starting today, whether or not your loved one is ready.",
    lessons: [
      { to: "/enabling-self-assessment", title: "Enabling self-assessment", why: "A quick, private check on where helping has become enabling." },
      { to: "/blog/how-to-stop-enabling-addiction", title: "How to stop enabling addiction", why: "Helping without cushioning the consequences." },
      { to: "/blog/how-to-set-healthy-boundaries-with-an-addicted-family-member", title: "How to set healthy boundaries", why: "Boundaries are about what you will do, not what they must do." },
      { to: "/blog/codependency-and-addiction", title: "Codependency and addiction", why: "Signs you have lost yourself, and the way back." },
      { to: "/blog/loved-one-with-addiction-asks-for-money", title: "When they ask for money", why: "What to say, word for word." },
    ],
  },
  {
    id: "communication",
    title: "4. Talking so they can hear you",
    summary: "Communication that lowers defensiveness and raises the odds they say yes to help.",
    lessons: [
      { to: "/blog/how-to-talk-to-loved-one-about-addiction", title: "How to talk to a loved one about their addiction", why: "Timing, tone and what to say." },
      { to: "/blog/why-lecturing-addicted-loved-one-backfires", title: "Why lecturing backfires", why: "And what to say instead." },
      { to: "/blog/how-to-encourage-loved-one-with-addiction", title: "Using positive reinforcement", why: "The CRAFT approach to encouraging change." },
      { to: "/blog/addiction-denial-how-to-respond-family-guide", title: "How to respond to denial", why: "When they insist there is no problem." },
      { to: "/blog/family-meeting-about-addiction-guide", title: "How to hold a family meeting about addiction", why: "Getting everyone on the same page." },
    ],
  },
  {
    id: "intervention",
    title: "5. Intervention",
    summary: "When a loved one keeps refusing help, a planned intervention gives the family a way to ask together.",
    lessons: [
      { to: "/intervention-help", title: "Intervention help: is it time?", why: "Warning signs and how to choose a next step." },
      { to: "/blog/what-to-expect-during-an-intervention", title: "What happens during an addiction intervention", why: "Step by step, before, during and after." },
      { to: "/blog/loved-one-wants-to-quit-but-keeps-using", title: "When they want to quit but keep using", why: "Understanding ambivalence." },
      { to: "/family-readiness-intensive", title: "Family Readiness Intensive", why: "Private planning with a certified interventionist." },
      { to: "/addiction-intervention-by-city", title: "Intervention help by city", why: "For families across the U.S. and Western Canada." },
    ],
  },
  {
    id: "treatment",
    title: "6. Choosing treatment",
    summary: "How to compare programs, pay for care and avoid the industry's worst practices.",
    lessons: [
      { to: "/blog/levels-of-care-addiction-treatment", title: "How levels of care work", why: "Detox, residential, PHP, IOP and outpatient." },
      { to: "/blog/what-is-medical-detox-family-guide", title: "What is medical detox?", why: "When it is needed and what happens." },
      { to: "/blog/questions-to-ask-treatment-center", title: "Questions to ask a treatment center", why: "Before you say yes." },
      { to: "/blog/medication-assisted-treatment-mat-addiction-families", title: "Medication-assisted treatment", why: "What families should know about MAT." },
      { to: "/blog/does-health-insurance-cover-drug-rehab", title: "Does insurance cover rehab?", why: "A family's guide to coverage." },
      { to: "/blog/what-to-do-while-waiting-for-rehab-bed-waitlist", title: "While you wait for a bed", why: "What to do on the waitlist." },
    ],
  },
  {
    id: "recovery",
    title: "7. Early recovery and relapse",
    summary: "Treatment is the beginning. What the family does next matters.",
    lessons: [
      { to: "/blog/first-90-days-after-rehab-family-guide", title: "The first 90 days after rehab", why: "A family guide to early recovery at home." },
      { to: "/blog/relapse-warning-signs-family-education", title: "Relapse warning signs", why: "Why relapse is a process, not a single event." },
      { to: "/blog/what-to-say-when-loved-one-relapses", title: "What to say when a loved one relapses", why: "Words that help instead of hurt." },
      { to: "/blog/rebuilding-trust-after-addiction-family-guide", title: "Rebuilding trust after addiction", why: "How trust comes back, slowly." },
      { to: "/blog/sobriety-vs-recovery-families", title: "Sobriety vs. recovery", why: "Why not using is only part of it." },
    ],
  },
  {
    id: "you",
    title: "8. Your own recovery",
    summary: "Families need support too, whether or not their loved one gets better.",
    lessons: [
      { to: "/family-squares", title: "Family Squares: free Monday meeting", why: "Support from other families every week on Zoom." },
      { to: "/blog/therapy-for-family-members-of-addicts", title: "Therapy for family members", why: "Why your healing matters too." },
      { to: "/blog/first-al-anon-meeting-what-to-expect", title: "Your first Al-Anon meeting", why: "What to expect." },
      { to: "/blog/letting-go-of-guilt-when-loved-one-has-addiction", title: "Letting go of guilt", why: "You did not cause it and cannot cure it." },
      { to: "/blog/how-to-talk-to-children-about-a-parents-addiction", title: "Talking to children about addiction", why: "Age-appropriate words for kids." },
      { to: "/blog/coping-with-an-adult-childs-addiction", title: "Coping with an adult child's addiction", why: "Self-care for parents." },
    ],
  },
];

const allLessons = modules.flatMap((module) => module.lessons);

const faqItems = [
  {
    question: "What is family education for addiction?",
    answer:
      "Family education for addiction teaches parents, spouses, siblings and other relatives how addiction works, how to stop enabling, how to communicate and set boundaries, how to choose treatment, and how to take care of themselves. Families who understand addiction make calmer decisions and are more likely to help a loved one accept treatment.",
  },
  {
    question: "Is this family addiction education free?",
    answer:
      "Yes. Every guide on this page is free to read. Family Squares, the Monday family meeting on Zoom, is also free. Private coaching and a family membership are available for families who want more structure.",
  },
  {
    question: "Where should we start?",
    answer:
      "Start with module 1 to understand addiction, then module 3 on enabling and boundaries, because those are the changes the family can make right away. If your loved one is refusing help and the risk is rising, go to module 5 on intervention.",
  },
  {
    question: "Who writes this education?",
    answer:
      "Sober Helpline's education is led by Matt Brown, a Certified Intervention Professional (CIP) with more than 20 years of experience helping families of people with addiction. Sober Helpline takes no referral fees from treatment programs.",
  },
  {
    question: "Does family education help if my loved one won't get help?",
    answer:
      "Yes. Family approaches such as CRAFT were designed for families whose loved one is not ready. Changing how the family responds can make treatment more likely and makes life more manageable for everyone, whatever your loved one decides.",
  },
];

export default function FamilyAddictionEducationGuide() {
  return (
    <>
      <SEOHead
        title="Family Education for Addiction: Free Learning Path | Sober Helpline"
        description="Free family addiction education in eight steps: how addiction works, alcoholism, enabling and boundaries, communication, intervention, treatment and recovery."
        faqItems={faqItems}
        personJsonLd={mattBrownPersonSchema}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Family education for addiction: a free learning path",
            url: PAGE_URL,
            description: "An eight-module learning path for families of people with addiction, built from Sober Helpline's free guides.",
            isAccessibleForFree: true,
            audience: { "@type": "Audience", audienceType: "Families of people with addiction" },
            author: { "@type": "Person", name: "Matt Brown" },
            publisher: { "@type": "Organization", name: "Sober Helpline", url: "https://soberhelpline.com" },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: allLessons.length,
              itemListElement: allLessons.map((lesson, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: lesson.title,
                url: `https://soberhelpline.com${lesson.to}`,
              })),
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://soberhelpline.com/" },
              { "@type": "ListItem", position: 2, name: "Family Addiction Education", item: PAGE_URL },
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
              <span aria-current="page">Family Addiction Education</span>
            </nav>

            <h1 className="text-4xl font-bold tracking-normal text-foreground md:text-5xl">Family education for addiction: a free learning path</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              When someone you love has an addiction, the family usually has to learn fast, in the middle of a crisis. This free learning path puts Sober Helpline's family guides in order, from understanding addiction to stopping enabling, talking so they can hear you, planning an intervention, choosing treatment and caring for yourself. Read one module a week, or jump to what you need tonight.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" onClick={() => trackConversionEvent("monday_zoom_click", { source: "education_path_hero" })}>
                <Link to="/family-squares"><Calendar className="h-4 w-4" aria-hidden="true" />Learn with other families on Monday</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/what-to-do-tonight">Need a plan for tonight?<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </Button>
            </div>

            <nav aria-label="Modules" className="mt-10 rounded-lg border border-border p-5">
              <h2 className="font-semibold text-foreground">The eight modules</h2>
              <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                {modules.map((module) => (
                  <li key={module.id}><a href={`#${module.id}`} className="text-primary hover:underline">{module.title}</a></li>
                ))}
              </ol>
            </nav>

            {modules.map((module) => (
              <section key={module.id} id={module.id} className="mt-12 scroll-mt-24" aria-labelledby={`${module.id}-title`}>
                <h2 id={`${module.id}-title`} className="text-2xl font-bold text-foreground md:text-3xl">{module.title}</h2>
                <p className="mt-2 text-muted-foreground">{module.summary}</p>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {module.lessons.map((lesson) => (
                    <Card key={lesson.to}><CardContent className="p-4">
                      <Link to={lesson.to} className="flex items-start gap-2 font-semibold text-foreground hover:text-primary">
                        <BookOpen className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        {lesson.title}
                      </Link>
                      <p className="mt-1 pl-6 text-sm text-muted-foreground">{lesson.why}</p>
                    </CardContent></Card>
                  ))}
                </div>
              </section>
            ))}

            <section className="mt-12" aria-labelledby="more">
              <h2 id="more" className="text-2xl font-bold text-foreground md:text-3xl">Want more structure?</h2>
              <p className="mt-3 text-muted-foreground">
                The <Link to="/roadmap" className="font-semibold text-primary underline underline-offset-4">Recovery Roadmap</Link> places your family in one of eight stages and gives you a step-by-step plan. <Link to="/family-membership" className="font-semibold text-primary underline underline-offset-4">Family membership</Link> adds a members-only education library and a private family forum. <Link to="/family-coaching" className="font-semibold text-primary underline underline-offset-4">Private coaching</Link> applies it all to your family's situation.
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
              Sober Helpline's family education is led by Matt Brown, a Certified Intervention Professional with more than 20 years of experience. It is education for families, not medical advice.
            </p>
          </div>
        </div>
        <AfterHoursSafetyStrip source="education_path" />
      </div>
    </>
  );
}
