export const mattBrownPersonSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Matt Brown",
  jobTitle: "Family interventionist and addiction family coach",
  worksFor: {
    "@type": "Organization",
    name: "Sober Helpline",
    url: "https://soberhelpline.com",
  },
  affiliation: [
    {
      "@type": "Organization",
      name: "Freedom Interventions",
      url: "https://freedominterventions.com",
    },
    {
      "@type": "Organization",
      name: "No More Enabling",
      url: "https://nomoreenabling.com",
    },
  ],
  url: "https://soberhelpline.com/family-consultation",
  telephone: "+1-458-298-8008",
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "Certified Intervention Professional (CIP)",
    credentialCategory: "certification",
  },
  knowsAbout: [
    "family addiction support",
    "intervention planning",
    "addiction recovery",
    "family coaching",
    "boundaries and enabling",
    "treatment readiness",
  ],
};
