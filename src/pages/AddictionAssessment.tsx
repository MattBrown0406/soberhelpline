import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, Phone } from "lucide-react";

import { useGuideTracking } from "@/hooks/useGuideTracking";
import SEOHead from "@/components/SEOHead";
import RelatedResources from "@/components/RelatedResources";
import MondayInvite from "@/components/MondayInvite";
import ToolBrandHeader from "@/components/ToolBrandHeader";

const questions = [
  "Has my loved one tried to cut back or stop using substances but failed repeatedly?",
  "Do they use more of the substance than intended or spend excessive time obtaining, using, or recovering from it?",
  "Have they become moody, irritable, anxious, or shown sudden personality changes?",
  "Are they neglecting work, school, family duties, or hobbies they once enjoyed?",
  "Have their relationships with family and friends deteriorated, with increased isolation or secrecy?",
  "Do they engage in risky behaviors, like driving under the influence or legal/financial troubles?",
  "Have I noticed physical signs such as weight changes, bloodshot eyes, tremors, or frequent illness?",
  "Does their substance use continue despite causing health issues, arguments, or other clear harm?",
  "Are they defensive, in denial, or making excuses when confronted about their use?",
  "Have I been covering for them, paying bills, or shielding them from consequences of their actions?",
  "Have they experienced withdrawal symptoms (shaking, sweating, nausea, anxiety, insomnia) when not using?",
];

const AddictionAssessment = () => {
  useGuideTracking("/addiction-assessment", "Addiction Assessment");
  const [checkedItems, setCheckedItems] = useState<boolean[]>(new Array(questions.length).fill(false));

  const assessmentSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Addiction Assessment for Families",
    "url": "https://soberhelpline.com/addiction-assessment",
    "applicationCategory": "HealthApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": "Free, confidential addiction assessment to help families understand their situation and find the right next steps."
  };

  const handleCheckChange = (index: number, checked: boolean) => {
    const newCheckedItems = [...checkedItems];
    newCheckedItems[index] = checked;
    setCheckedItems(newCheckedItems);
  };

  const totalChecked = checkedItems.filter(Boolean).length;
  const isDefensiveOrInDenial = checkedItems[8]; // Question 9: defensive/denial question
  const hasWithdrawalSymptoms = checkedItems[10]; // Question 11: withdrawal symptoms

  const getCareLevelWithDetox = (baseLevel: string) => {
    if (hasWithdrawalSymptoms && !baseLevel.includes("Medical Detox")) {
      return `Medical Detox / ${baseLevel}`;
    }
    return baseLevel;
  };

  const getSeverity = (count: number) => {
    if (count >= 6) return { 
      label: "Severe", 
      color: "text-red-600",
      careLevel: "Interventionist / Medical Detox / Inpatient Treatment"
    };
    if (count >= 4) return { 
      label: "Moderate", 
      color: "text-orange-500",
      careLevel: getCareLevelWithDetox(isDefensiveOrInDenial ? "Interventionist / Inpatient Treatment" : "Outpatient Treatment")
    };
    if (count >= 2) return { 
      label: "Mild", 
      color: "text-yellow-600",
      careLevel: getCareLevelWithDetox(isDefensiveOrInDenial ? "Interventionist / Therapists / Outpatient Treatment" : "Therapists / Outpatient Treatment")
    };
    return { 
      label: "Below threshold", 
      color: "text-muted-foreground",
      careLevel: hasWithdrawalSymptoms ? "Medical Detox / Education & Support Groups" : "Education & Support Groups"
    };
  };

  const severity = getSeverity(totalChecked);

  // AEO-optimized FAQ items
  const faqItems = [
    { question: "How do I know if someone is addicted?", answer: "Look for signs like failed attempts to stop, using more than intended, neglecting responsibilities, withdrawal symptoms, and continued use despite negative consequences. Our assessment covers 11 key warning signs based on DSM-5 criteria." },
    { question: "What does a mild substance use disorder mean?", answer: "A mild substance use disorder involves 2-3 symptoms from the diagnostic criteria. It may still require professional support such as therapy or outpatient treatment, especially if the person is defensive about their use." },
    { question: "When is inpatient treatment necessary?", answer: "Inpatient treatment is typically recommended when 6 or more symptoms are present, indicating severe substance use disorder. It may also be needed if there are withdrawal symptoms requiring medical supervision." },
    { question: "Should I confront my loved one about their addiction?", answer: "Consider consulting a professional interventionist first, especially if your loved one is defensive or in denial. They can guide you on how to have effective conversations that encourage treatment acceptance." }
  ];

  // HowTo schema for assessing addiction
  const howToSteps = [
    { name: "Review the warning signs", text: "Go through each of the 11 questions based on DSM-5 substance use disorder criteria, checking any that apply to your loved one." },
    { name: "Count your responses", text: "Total the number of warning signs you identified. 2-3 indicates mild, 4-5 moderate, and 6+ severe substance use disorder." },
    { name: "Note specific concerns", text: "Pay special attention to withdrawal symptoms (requiring medical detox) and defensive behavior (suggesting professional intervention may help)." },
    { name: "Review recommendations", text: "Based on your assessment, review the suggested level of care and appropriate resources for your situation." },
    { name: "Seek professional guidance", text: "Contact a professional for personalized guidance, especially for moderate to severe assessments." }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Free Addiction Assessment for Families | Sober Helpline"
        description="Take our free, confidential addiction assessment to understand what you're dealing with and get personalized guidance for your family's next steps."
        jsonLd={assessmentSchema}
        faqItems={faqItems}
        howToSteps={howToSteps}
        howToName="How to Assess if Someone Has a Substance Use Disorder"
        howToDescription="A step-by-step guide to evaluate warning signs of addiction and determine appropriate care level"
        speakableSelectors={["h1", ".assessment-intro", ".severity-result"]}
      />
      <div className="container mx-auto px-4 py-4">

        <div className="max-w-4xl mx-auto">
          <ToolBrandHeader
            title="Addiction Assessment"
            compactHeadingTag="h1"
            subtitle="Use the questions below to assess whether your loved one may be struggling with substance use disorder. Based on DSM-5 diagnostic criteria for substance use disorders."
            clinicalNote="Adapted from the DSM-5 (Diagnostic and Statistical Manual of Mental Disorders, 5th Edition) criteria for Substance Use Disorders. This is an educational screening tool, not a clinical diagnosis."
          />
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base mb-4">
            In the United States, about 54.2 million people needed treatment for a substance use disorder in 2023, but only about 23% (12.5 million) received treatment during the past year.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-lg p-6 md:p-8 shadow-lg mb-8">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-6 text-center">
              10 Key Questions to Ask Yourself
            </h2>
            
            <ol className="space-y-4">
              {questions.map((question, index) => (
                <li key={index} className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                  <span className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </span>
                  <p className="text-foreground leading-relaxed flex-1">{question}</p>
                  <Checkbox
                    checked={checkedItems[index]}
                    onCheckedChange={(checked) => handleCheckChange(index, checked as boolean)}
                    className="w-6 h-6 flex-shrink-0"
                  />
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-accent rounded-lg p-6 md:p-8 mb-8">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              <div className="flex-1 text-sm md:text-base text-foreground">
                <p className="leading-relaxed">
                  According to the DSM (Diagnostic and Statistical Manual) answering "yes" to several suggests addiction may be present. Over a 12-month period, a person qualifies for an SUD (substance use disorder) diagnosis by meeting at least 2 of the 10 criteria, with severity graded as <strong>mild (2-3 criteria)</strong>, <strong>moderate (4-5)</strong>, or <strong>severe (6+)</strong>.
                </p>
              </div>
              <div className="flex-shrink-0 bg-card rounded-lg p-6 shadow-md text-center min-w-[200px]">
                <p className="text-sm text-muted-foreground mb-2">Questions Checked</p>
                <p className="text-4xl font-bold text-primary mb-2">{totalChecked}</p>
                <p className={`text-sm font-semibold ${severity.color}`}>
                  {severity.label}
                </p>
                {totalChecked >= 2 && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-1">Recommended Level of Care</p>
                    <p className="text-sm font-semibold text-primary">{severity.careLevel}</p>
                  </div>
                )}
              </div>
            </div>
            {totalChecked >= 2 && (
              <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-sm text-foreground leading-relaxed mb-3">
                  <strong>Recommendation:</strong>{" "}
                  {totalChecked >= 6 && (
                    <>A professional interventionist is strongly recommended to help your loved one accept treatment. Medical detox with 24/7 supervision followed by inpatient treatment is appropriate for this level of severity.</>
                  )}
                  {totalChecked >= 4 && totalChecked < 6 && (
                    <>
                      {isDefensiveOrInDenial 
                        ? `Because your loved one appears defensive or in denial about their use, a professional interventionist and inpatient treatment are recommended.${hasWithdrawalSymptoms ? " Medical detox is also strongly recommended due to the presence of withdrawal symptoms." : ""}`
                        : `Outpatient treatment or intensive outpatient (IOP) is recommended. Structured therapy and support are important at this stage.${hasWithdrawalSymptoms ? " Medical detox is strongly recommended due to the presence of withdrawal symptoms." : ""}`}
                    </>
                  )}
                  {totalChecked >= 2 && totalChecked < 4 && (
                    <>
                      {isDefensiveOrInDenial
                        ? `Because your loved one appears defensive or in denial, consulting with a professional interventionist may help. Individual therapy and/or outpatient treatment is also recommended.${hasWithdrawalSymptoms ? " Medical detox is strongly recommended due to the presence of withdrawal symptoms." : ""}`
                        : `Individual therapy with a licensed therapist experienced in substance use disorders and/or outpatient treatment may be beneficial.${hasWithdrawalSymptoms ? " Medical detox is strongly recommended due to the presence of withdrawal symptoms." : ""}`}
                    </>
                  )}
                </p>
                {totalChecked < 6 && (
                  <p className="text-sm text-foreground leading-relaxed">
                    <strong>Recovery Support:</strong> Participation in recovery fellowships can provide ongoing peer support:{" "}
                    <a href="https://www.aa.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">AA</a>,{" "}
                    <a href="https://na.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">NA</a>,{" "}
                    <a href="https://www.smartrecovery.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">SMART Recovery</a>, or{" "}
                    <a href="https://www.refugerecovery.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Refuge Recovery</a>.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="bg-card rounded-lg p-6 md:p-8 text-center shadow-lg">
            <p className="text-muted-foreground mb-6">
              Professional assessment is the next step for intervention and support.
            </p>
            <a href="tel:4582988008">
              <Button size="lg" className="font-semibold flex items-center gap-2 mx-auto">
                <Phone className="w-4 h-4" />
                Call Us: (458) 298-8008
              </Button>
            </a>
          </div>

          <MondayInvite
            source="addiction_assessment_end"
            className="mt-6"
            heading="Checking this for someone you love?"
            body="Bring what you noticed to Family Squares, the free family support meeting on Zoom every Monday night. You can listen with your camera off or ask what to do next."
          />
        </div>
      </div>
      <RelatedResources currentPath="/addiction-assessment" />
    </div>
  );
};

export default AddictionAssessment;
