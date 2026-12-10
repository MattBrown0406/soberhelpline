// One Person entity for Matt Brown, used on every page that names him. The
// sameAs links tie Sober Helpline, Freedom Interventions, No More Enabling and
// The Party Wreckers podcast to the same person, which is how search engines
// and AI assistants recognize one expert across sites. Only list profiles that
// are his; never add a review, award or credential that is not verified.
export const mattBrownPersonSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://soberhelpline.com/about#matt-brown",
  name: "Matt Brown",
  jobTitle: "Certified Intervention Professional and family addiction coach",
  description:
    "Matt Brown is a Certified Intervention Professional (CIP) based in Oregon with more than 20 years of experience helping families of people with addiction. He leads Sober Helpline's free Family Squares meeting, family coaching and intervention planning, and hosts The Party Wreckers podcast.",
  worksFor: {
    "@type": "Organization",
    "@id": "https://soberhelpline.com/#organization",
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
  sameAs: [
    "https://freedominterventions.com/interventionist",
    "https://nomoreenabling.com",
    "https://partywreckers.com",
    "https://podcasts.apple.com/us/podcast/the-party-wreckers/id1611904917",
    "https://open.spotify.com/show/4YJLvnFuZr5EkcGs9b47fn",
  ],
  url: "https://soberhelpline.com/about",
  telephone: "+1-458-298-8008",
  homeLocation: { "@type": "State", name: "Oregon", containedInPlace: { "@type": "Country", name: "United States" } },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "Certified Intervention Professional (CIP)",
    credentialCategory: "certification",
  },
  knowsAbout: [
    "addiction intervention",
    "family addiction support",
    "alcoholism and alcohol use disorder",
    "family education for addiction",
    "intervention planning",
    "addiction recovery",
    "family coaching",
    "boundaries and enabling",
    "CRAFT (Community Reinforcement and Family Training)",
    "treatment readiness",
  ],
};
