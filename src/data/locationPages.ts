// Location pages for families outside the original western-state set:
// Western Canada, the remaining western states, more western cities, and large
// U.S. metros. Every page describes REMOTE family support (Family Squares on
// Zoom, coaching by phone/video) and where in-person interventions are
// arranged. Never add local offices, staff, outcomes, prices or statistics.
//
// scripts/prerender-routes.mjs and scripts/generate-sitemap.mjs read this file
// with regular expressions. Keep `path`, then `seoTitle`, then
// `metaDescription` as the first three string fields of each entry, use double
// quotes, and never put a double quote inside those three strings.

// Family Squares stays at 7:00 PM in Bend, Oregon. Most of B.C., Alberta,
// Saskatchewan, and Manitoba use UTC−7, −6, −6, and −5 year-round,
// while Oregon switches between UTC−8 (standard) and UTC−7 (daylight).
export const westernCanadaMeetingTimes = [
  { code: "BC", label: "British Columbia (most locations)", standard: "8:00 PM", daylight: "7:00 PM" },
  { code: "AB", label: "Alberta", standard: "9:00 PM", daylight: "8:00 PM" },
  { code: "SK", label: "Saskatchewan (most locations)", standard: "9:00 PM", daylight: "8:00 PM" },
  { code: "MB", label: "Manitoba", standard: "10:00 PM", daylight: "9:00 PM" },
] as const;

function canadaMeetingTime(code: (typeof westernCanadaMeetingTimes)[number]["code"], qualifier = "") {
  const { standard, daylight } = westernCanadaMeetingTimes.find((entry) => entry.code === code)!;
  return `${standard} when Oregon is on standard time and ${daylight} when Oregon is on daylight time${qualifier}`;
}

export type LocationHub = "western-us" | "western-canada" | "us-cities";

export interface LocationResource {
  name: string;
  description: string;
  phone?: string;
  url?: string;
}

export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationPage {
  path: string;
  seoTitle: string;
  metaDescription: string;
  kind: "region" | "city";
  country: "US" | "CA";
  hub: LocationHub;
  /** City or region name as families say it. */
  name: string;
  /** State or province the place is in (same as name for a region page). */
  region: string;
  regionAbbr: string;
  /** Region page on this site, when there is one. */
  regionPath?: string;
  h1: string;
  intro: string;
  /** When Monday 7:00 PM Pacific falls locally. */
  meetingTime: string;
  /** What families here commonly run into. Qualitative only: no statistics. */
  localContext: string[];
  /** Involuntary-treatment or other legal note, only where verified. */
  legalNote?: string;
  resources: LocationResource[];
  faq: LocationFaq[];
  /** Other pages on this site to link as nearby options. */
  nearby: string[];
}

const usBase: LocationResource[] = [
  { name: "988 Suicide & Crisis Lifeline", description: "Call or text 988 any time for a mental health, suicide or substance use crisis.", phone: "988", url: "https://988lifeline.org" },
  { name: "SAMHSA National Helpline", description: "Free, confidential treatment referral and information, 24 hours a day, in English and Spanish.", phone: "1-800-662-4357", url: "https://findtreatment.gov" },
  { name: "Al-Anon Family Groups", description: "Free peer support for family and friends of people who drink. Find in-person and online meetings near you.", url: "https://al-anon.org/al-anon-meetings/" },
  { name: "Nar-Anon Family Groups", description: "Free peer support for families of people who use drugs, with phone and online meetings.", url: "https://www.nar-anon.org" },
];

const caBase: LocationResource[] = [
  { name: "9-8-8 Suicide Crisis Helpline (Canada)", description: "Call or text 9-8-8 any time, anywhere in Canada, in English or French.", phone: "988", url: "https://988.ca" },
  { name: "Al-Anon Family Groups", description: "Al-Anon serves the U.S. and Canada. Find in-person and online meetings for families of people who drink.", url: "https://al-anon.org/al-anon-meetings/" },
  { name: "Nar-Anon Family Groups", description: "Free peer support for families of people who use drugs, including phone and online meetings.", url: "https://www.nar-anon.org" },
];

const bcResources: LocationResource[] = [
  { name: "Alcohol and Drug Information and Referral Service (ADIRS)", description: "Free, confidential B.C.-wide information on detox, counselling, treatment and recovery homes. Listed hours vary, so check before calling late at night.", phone: "1-800-663-1441", url: "https://www.healthlinkbc.ca/find-care/find-health-services/program/alcohol-and-drug-information-and-referral-service" },
  { name: "HealthLink BC 8-1-1", description: "Call 8-1-1 to speak with a nurse or get health service information anywhere in B.C.", phone: "811", url: "https://www.healthlinkbc.ca" },
];

const abResources: LocationResource[] = [
  { name: "Alberta Addiction Helpline", description: "Free, confidential help 24/7 for alcohol, drugs and gambling, for anyone in Alberta, including family members.", phone: "1-866-332-2322" },
  { name: "Health Link 8-1-1", description: "Call 8-1-1 for nurse advice and health information anywhere in Alberta.", phone: "811" },
];

const skResources: LocationResource[] = [
  { name: "HealthLine 8-1-1", description: "Call 8-1-1 anywhere in Saskatchewan for nurse advice, including mental health and addictions support.", phone: "811" },
];

export const locationPages: LocationPage[] = [
  // ---------------------------------------------------------------------------
  // Western Canada: provinces
  // ---------------------------------------------------------------------------
  {
    path: "/british-columbia-family-support",
    seoTitle: "Addiction Intervention & Family Support in British Columbia",
    metaDescription: "Help for B.C. families when a loved one has an addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning by video.",
    kind: "region", country: "CA", hub: "western-canada",
    name: "British Columbia", region: "British Columbia", regionAbbr: "BC",
    h1: "Addiction intervention and family support in British Columbia",
    intro: "British Columbia has lived with a declared toxic drug public health emergency since 2016, and families across the province are carrying the weight of it, from the Lower Mainland to Vancouver Island and the Interior. Sober Helpline gives B.C. families a place to start: a free weekly family meeting on Zoom, private coaching by phone or video, and help deciding whether it is time for a professional intervention.",
    meetingTime: canadaMeetingTime("BC", " (in most of B.C.)"),
    localContext: [
      "Publicly funded treatment is available, but families often meet waitlists, and many also look at private programs and recovery homes they have never heard of before.",
      "Supportive recovery homes vary widely. Ask whether a home is registered with the province and what support it actually provides before your loved one moves in.",
      "When a loved one is using in a city far from home, families need a plan they can carry out from a distance. That is a large part of what coaching covers.",
    ],
    legalNote: "B.C. has expanded involuntary care under the Mental Health Act for some people with severe addiction alongside mental illness or brain injury. It applies to a narrow group, and most families still work toward a voluntary yes. Ask a physician or lawyer how it applies to your situation.",
    resources: [...bcResources, ...caBase],
    faq: [
      { question: "Can a family in British Columbia join Family Squares?", answer: `Yes. Family Squares is free on Zoom every Monday at 7:00 PM in Bend, Oregon. That's ${canadaMeetingTime("BC", " (in most of B.C.)")}.` },
      { question: "Does Sober Helpline have an office in B.C.?", answer: "No. Sober Helpline has no local offices. Family coaching and intervention planning happen by phone and video with Matt Brown, a Certified Intervention Professional based in Oregon." },
    ],
    nearby: ["/british-columbia/vancouver", "/british-columbia/victoria", "/british-columbia/surrey", "/british-columbia/kelowna", "/washington-family-support", "/washington/seattle"],
  },
  {
    path: "/alberta-family-support",
    seoTitle: "Addiction Intervention & Family Support in Alberta",
    metaDescription: "Help for Alberta families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning by phone or video.",
    kind: "region", country: "CA", hub: "western-canada",
    name: "Alberta", region: "Alberta", regionAbbr: "AB",
    h1: "Addiction intervention and family support in Alberta",
    intro: "Alberta families are watching big changes in how the province approaches addiction, with a recovery-focused system and a new law on compassionate intervention. Policy does not tell a parent or spouse what to do tonight. Sober Helpline gives Alberta families free weekly support, private coaching, and help deciding whether a professional intervention is the right step.",
    meetingTime: canadaMeetingTime("AB"),
    localContext: [
      "Shift and rotation work, including camp jobs, can hide a drinking or drug problem for months, and then everything surfaces at once when a loved one comes home.",
      "Families in smaller centres often have to choose between waiting for a local option and travelling to Calgary, Edmonton or out of province for treatment.",
      "A loved one who is still working and paying bills may not look like they need help. High-functioning addiction is one of the most common things families bring to coaching.",
    ],
    legalNote: "Alberta's Compassionate Intervention Act received royal assent in May 2025. It creates a process for treatment orders when someone's substance use makes them a danger to themselves or others, and it replaces the old PChAD program for youth. Check the Government of Alberta's compassionate intervention page for what is in effect now before relying on it.",
    resources: [...abResources, { name: "Government of Alberta: compassionate intervention", description: "Official information on the Compassionate Intervention Act and its current status.", url: "https://www.alberta.ca/compassionate-intervention" }, ...caBase],
    faq: [
      { question: "What time is Family Squares in Alberta?", answer: `The free Monday Zoom meeting starts at ${canadaMeetingTime("AB")}.` },
      { question: "Is a compassionate intervention order the same as a family intervention?", answer: "No. A treatment order under Alberta's Compassionate Intervention Act is a legal process. A family intervention is a planned, voluntary conversation in which the family asks their loved one to accept treatment that is already arranged. Many families start with the voluntary route." },
    ],
    nearby: ["/alberta/calgary", "/alberta/edmonton", "/british-columbia-family-support", "/saskatchewan-family-support", "/montana-family-support"],
  },
  {
    path: "/saskatchewan-family-support",
    seoTitle: "Addiction Intervention & Family Support in Saskatchewan",
    metaDescription: "Saskatchewan families dealing with a loved one's addiction: free Monday Family Squares on Zoom, coaching by phone or video, and intervention planning.",
    kind: "region", country: "CA", hub: "western-canada",
    name: "Saskatchewan", region: "Saskatchewan", regionAbbr: "SK",
    h1: "Addiction intervention and family support in Saskatchewan",
    intro: "In Saskatchewan the distances are real. A family in a small town may be hours from a detox bed, a treatment program or even a family support meeting. Sober Helpline brings the support to you: a free weekly family meeting on Zoom, private coaching by phone or video, and help planning an intervention when your loved one keeps refusing help.",
    meetingTime: canadaMeetingTime("SK", " (in most of Saskatchewan)"),
    localContext: [
      "Rural families often have one local option or none, so they need to compare programs in Saskatoon, Regina and out of province without wasting weeks.",
      "In small communities everyone knows everyone. Many families keep quiet out of worry about what people will say, and that silence makes the problem harder to address.",
      "Crystal meth and alcohol both come up often in family conversations from the province, and they call for different safety plans.",
    ],
    resources: [...skResources, ...caBase],
    faq: [
      { question: "What time is Family Squares in Saskatchewan?", answer: `The free Monday Zoom meeting starts at ${canadaMeetingTime("SK", " (in most of Saskatchewan)")}.` },
      { question: "We live far from any treatment program. Can you still help?", answer: "Yes. Coaching and intervention planning happen by phone and video, so distance does not matter for the planning. Part of that work is choosing a program and planning the travel before anyone talks to your loved one." },
    ],
    nearby: ["/saskatchewan/saskatoon", "/saskatchewan/regina", "/alberta-family-support", "/manitoba-family-support"],
  },
  {
    path: "/manitoba-family-support",
    seoTitle: "Addiction Intervention & Family Support in Manitoba",
    metaDescription: "Help for Manitoba families when someone they love has an addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning.",
    kind: "region", country: "CA", hub: "western-canada",
    name: "Manitoba", region: "Manitoba", regionAbbr: "MB",
    h1: "Addiction intervention and family support in Manitoba",
    intro: "Families in Manitoba, from Winnipeg to the North, often feel they are handling a loved one's addiction on their own. Sober Helpline gives Manitoba families a free weekly meeting with other families on Zoom, private coaching by phone or video, and help deciding whether a professional intervention is the right step.",
    meetingTime: canadaMeetingTime("MB"),
    localContext: [
      "Families from northern and rural Manitoba often depend on programs in Winnipeg, which means planning travel and time away from work before treatment starts.",
      "Methamphetamine and alcohol bring different risks, including psychosis and dangerous withdrawal. Families need a safety plan that fits the substance.",
      "Many families wait for a crisis because they do not know what else to do. Education before the crisis gives them more choices.",
    ],
    resources: [...caBase],
    faq: [
      { question: "What time is Family Squares in Manitoba?", answer: `The free Monday Zoom meeting starts at ${canadaMeetingTime("MB")}.` },
      { question: "Can a family in Manitoba get intervention help?", answer: "Intervention planning and coaching happen by phone and video with Matt Brown. In-person interventions are arranged through Freedom Interventions; ask them directly whether they can travel to your community." },
    ],
    nearby: ["/manitoba/winnipeg", "/saskatchewan-family-support", "/minnesota/minneapolis"],
  },

  // ---------------------------------------------------------------------------
  // Western Canada: cities
  // ---------------------------------------------------------------------------
  {
    path: "/british-columbia/vancouver",
    seoTitle: "Addiction Intervention & Family Help in Vancouver, BC",
    metaDescription: "Vancouver families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning with a certified expert.",
    kind: "city", country: "CA", hub: "western-canada",
    name: "Vancouver", region: "British Columbia", regionAbbr: "BC", regionPath: "/british-columbia-family-support",
    h1: "Addiction intervention and family support in Vancouver, B.C.",
    intro: "Vancouver families see the toxic drug crisis every day, and when it reaches your own family the public conversation stops being abstract. The questions become personal: Is my son safe tonight? Should we keep paying his rent? Is it time for an intervention? Sober Helpline helps Vancouver families answer those questions with a plan.",
    meetingTime: canadaMeetingTime("BC"),
    localContext: [
      "With a toxic and unpredictable drug supply, families need an overdose safety plan, including naloxone, while they work on getting their loved one into treatment.",
      "Families in Metro Vancouver often have more options than the rest of the province, but sorting public programs, private programs and recovery homes takes time they do not have.",
      "Many families have a loved one who has drifted downtown or out of touch. Coaching helps families stay connected without funding the addiction.",
    ],
    resources: [...bcResources, ...caBase],
    faq: [
      { question: "Can Vancouver families join the free family meeting?", answer: `Yes. Family Squares is free and open to any family member. On Mondays in Vancouver, it starts at ${canadaMeetingTime("BC")}.` },
      { question: "Does Sober Helpline do interventions in Vancouver?", answer: "Planning and coaching happen by phone and video. In-person interventions are arranged through Freedom Interventions; ask them whether they can travel to Vancouver for your family." },
    ],
    nearby: ["/british-columbia/surrey", "/british-columbia/victoria", "/british-columbia/kelowna", "/washington/seattle", "/washington/bellevue"],
  },
  {
    path: "/british-columbia/victoria",
    seoTitle: "Addiction Intervention & Family Help in Victoria, BC",
    metaDescription: "Victoria and Vancouver Island families: free Monday Family Squares on Zoom, private coaching, and addiction intervention planning by phone or video.",
    kind: "city", country: "CA", hub: "western-canada",
    name: "Victoria", region: "British Columbia", regionAbbr: "BC", regionPath: "/british-columbia-family-support",
    h1: "Addiction intervention and family support in Victoria, B.C.",
    intro: "On Vancouver Island, a family's options can depend on a ferry schedule. When a loved one needs detox or treatment that is not available on the Island, the family has to plan travel as well as the conversation. Sober Helpline helps Victoria families build that plan from start to finish.",
    meetingTime: canadaMeetingTime("BC"),
    localContext: [
      "Families on the Island often weigh a local program against one on the mainland. The right choice depends on level of care, not just distance.",
      "Victoria has many retirees and older adults. Alcohol problems in later life are easy to miss and can be complicated by medications.",
      "Young adults who moved to the city for school or work can hide a problem from family for a long time.",
    ],
    resources: [...bcResources, ...caBase],
    faq: [
      { question: "We live on Vancouver Island. Can we still get coaching?", answer: "Yes. All coaching and intervention planning happen by phone and video, so the Island is no barrier." },
      { question: "What time is the Monday family meeting in Victoria?", answer: `The free Monday Zoom meeting starts at ${canadaMeetingTime("BC")}.` },
    ],
    nearby: ["/british-columbia/vancouver", "/british-columbia/surrey", "/washington/seattle", "/washington/olympia"],
  },
  {
    path: "/british-columbia/surrey",
    seoTitle: "Addiction Intervention & Family Help in Surrey, BC",
    metaDescription: "Surrey and Fraser Valley families: free Monday Family Squares on Zoom, private coaching, and intervention planning when a loved one refuses help.",
    kind: "city", country: "CA", hub: "western-canada",
    name: "Surrey", region: "British Columbia", regionAbbr: "BC", regionPath: "/british-columbia-family-support",
    h1: "Addiction intervention and family support in Surrey, B.C.",
    intro: "Surrey is one of the fastest-growing cities in Canada, and many families here live in multigenerational homes where parents, grandparents and siblings all have a say. When addiction enters a family like that, everyone has an opinion and nobody has a plan. Sober Helpline helps Surrey families get on the same page first.",
    meetingTime: canadaMeetingTime("BC"),
    localContext: [
      "When several generations share a home, enabling can come from many directions at once: money from one person, a place to sleep from another, excuses from a third.",
      "Some families worry about what the community will think, so they keep the problem private for years. Getting support does not mean telling everyone.",
      "Families in Surrey and the Fraser Valley compare programs across the Lower Mainland and need help sorting what fits.",
    ],
    resources: [...bcResources, ...caBase],
    faq: [
      { question: "Our whole extended family disagrees about what to do. Can you help?", answer: "Yes. Getting the family aligned is often the first and most important step. Coaching helps everyone agree on boundaries and a plan before anyone approaches your loved one." },
      { question: "Is the family meeting confidential?", answer: "Family Squares is a free Zoom meeting where families share first names only if they choose. You can listen without speaking." },
    ],
    nearby: ["/british-columbia/vancouver", "/british-columbia/kelowna", "/british-columbia/victoria", "/washington/bellevue"],
  },
  {
    path: "/british-columbia/kelowna",
    seoTitle: "Addiction Intervention & Family Help in Kelowna, BC",
    metaDescription: "Kelowna and Okanagan families: free Monday Family Squares on Zoom, private coaching, and help vetting treatment and recovery homes before you commit.",
    kind: "city", country: "CA", hub: "western-canada",
    name: "Kelowna", region: "British Columbia", regionAbbr: "BC", regionPath: "/british-columbia-family-support",
    h1: "Addiction intervention and family support in Kelowna, B.C.",
    intro: "The Okanagan has a large number of private treatment programs and recovery homes, and families in Kelowna are often surrounded by options without a clear way to judge them. Sober Helpline helps Okanagan families slow down, ask the right questions and choose a plan, including an intervention when a loved one keeps saying no.",
    meetingTime: canadaMeetingTime("BC"),
    localContext: [
      "More options means more marketing. Ask any program or recovery home how it is licensed or registered, who provides clinical care, and what happens after discharge.",
      "Tourism and seasonal work can make heavy drinking look normal until it clearly is not.",
      "Families from smaller Interior towns often look to Kelowna first, then need help deciding whether a program there is the right level of care.",
    ],
    resources: [...bcResources, ...caBase],
    faq: [
      { question: "How do we know if a recovery home in Kelowna is any good?", answer: "Ask whether it is registered with the province, what support staff provide, whether residents are drug tested, and how it handles relapse. Our guide on questions to ask a treatment center covers the rest." },
      { question: "Can we start with free support?", answer: `Yes. Family Squares is free every Monday on Zoom. In Kelowna it starts at ${canadaMeetingTime("BC")}.` },
    ],
    nearby: ["/british-columbia/vancouver", "/british-columbia/surrey", "/alberta/calgary", "/washington/spokane"],
  },
  {
    path: "/alberta/calgary",
    seoTitle: "Addiction Intervention & Family Help in Calgary, Alberta",
    metaDescription: "Calgary families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and planning with a certified interventionist.",
    kind: "city", country: "CA", hub: "western-canada",
    name: "Calgary", region: "Alberta", regionAbbr: "AB", regionPath: "/alberta-family-support",
    h1: "Addiction intervention and family support in Calgary, Alberta",
    intro: "Many Calgary families describe the same thing: a loved one who is successful at work and falling apart at home. High incomes and demanding jobs can keep an addiction hidden for a long time. Sober Helpline helps Calgary families see the pattern clearly, stop the enabling, and plan an intervention when it is time.",
    meetingTime: canadaMeetingTime("AB"),
    localContext: [
      "Energy-sector and rotation schedules can mean weeks of normal followed by days of chaos. Families need a plan for both.",
      "When a loved one earns good money, the usual consequences come late. Families have to decide which consequences they will stop absorbing.",
      "Alberta's recovery-focused system is adding new treatment capacity, so families benefit from help comparing what is available now.",
    ],
    resources: [...abResources, ...caBase],
    faq: [
      { question: "What time is Family Squares in Calgary?", answer: `The free Monday Zoom meeting starts at ${canadaMeetingTime("AB")}.` },
      { question: "My husband still works every day. Is an intervention too much?", answer: "Not necessarily. Many people with a serious addiction keep working. The Family Readiness Intensive helps you decide whether a formal intervention fits or whether another step comes first." },
    ],
    nearby: ["/alberta/edmonton", "/british-columbia/kelowna", "/montana/billings", "/british-columbia/vancouver"],
  },
  {
    path: "/alberta/edmonton",
    seoTitle: "Addiction Intervention & Family Help in Edmonton, Alberta",
    metaDescription: "Edmonton and northern Alberta families: free Monday Family Squares on Zoom, coaching by phone or video, and intervention planning when a loved one refuses help.",
    kind: "city", country: "CA", hub: "western-canada",
    name: "Edmonton", region: "Alberta", regionAbbr: "AB", regionPath: "/alberta-family-support",
    h1: "Addiction intervention and family support in Edmonton, Alberta",
    intro: "Edmonton is the gateway for families from across northern Alberta and beyond. When a loved one in a camp town or a small community needs help, the plan often runs through Edmonton. Sober Helpline helps families build that plan by phone or video, whether they live in the city or hours away.",
    meetingTime: canadaMeetingTime("AB"),
    localContext: [
      "Families often coordinate from a distance, with a loved one working or living far from home. Coaching covers how to set boundaries and plan treatment when you cannot be there in person.",
      "Long winters, isolation and shift work all come up when families describe how drinking escalated.",
      "Parents of teens and young adults ask how Alberta's new youth treatment rules apply. Check current provincial guidance and ask a professional.",
    ],
    resources: [...abResources, ...caBase],
    faq: [
      { question: "Can Edmonton families get intervention help?", answer: "Yes. Planning happens by phone and video with Matt Brown, a Certified Intervention Professional. In-person interventions are arranged through Freedom Interventions; ask them about travel to Edmonton." },
      { question: "What time is the Monday meeting in Edmonton?", answer: "8:00 PM Mountain Time, which is 7:00 PM Pacific." },
    ],
    nearby: ["/alberta/calgary", "/saskatchewan/saskatoon", "/alberta-family-support"],
  },
  {
    path: "/saskatchewan/saskatoon",
    seoTitle: "Addiction Intervention & Family Help in Saskatoon, SK",
    metaDescription: "Saskatoon families dealing with addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning by phone or video.",
    kind: "city", country: "CA", hub: "western-canada",
    name: "Saskatoon", region: "Saskatchewan", regionAbbr: "SK", regionPath: "/saskatchewan-family-support",
    h1: "Addiction intervention and family support in Saskatoon, Saskatchewan",
    intro: "Saskatoon families often carry two jobs at once: dealing with a loved one's addiction and holding the rest of the family together. Sober Helpline gives you a free weekly meeting with families who understand, private coaching when you need a plan, and help deciding whether an intervention is the right step.",
    meetingTime: canadaMeetingTime("SK"),
    localContext: [
      "University students and young adults new to the city can slide into heavy use with nobody close enough to notice.",
      "Families from surrounding rural areas often travel into Saskatoon for services and need a plan that works from home.",
      "Meth and alcohol are both common concerns, and each calls for a different safety plan.",
    ],
    resources: [...skResources, ...caBase],
    faq: [
      { question: "What time is Family Squares in Saskatoon?", answer: `The free Monday Zoom meeting starts at ${canadaMeetingTime("SK")}.` },
      { question: "Is the meeting free?", answer: "Yes. Family Squares is free and does not require a membership." },
    ],
    nearby: ["/saskatchewan/regina", "/alberta/edmonton", "/saskatchewan-family-support"],
  },
  {
    path: "/saskatchewan/regina",
    seoTitle: "Addiction Intervention & Family Help in Regina, SK",
    metaDescription: "Regina families facing a loved one's addiction: free Monday Family Squares on Zoom, coaching by phone or video, and intervention planning.",
    kind: "city", country: "CA", hub: "western-canada",
    name: "Regina", region: "Saskatchewan", regionAbbr: "SK", regionPath: "/saskatchewan-family-support",
    h1: "Addiction intervention and family support in Regina, Saskatchewan",
    intro: "When addiction hits a family in Regina, people often do not know who to call first. Sober Helpline is a starting point: a free family meeting every Monday on Zoom, private coaching to build a plan, and intervention planning when your loved one keeps refusing help.",
    meetingTime: canadaMeetingTime("SK"),
    localContext: [
      "Families in southern Saskatchewan often compare programs in Regina, Saskatoon and out of province, and need help choosing the right level of care.",
      "A government or office job can make a drinking problem easy to hide until it affects work.",
      "Families in smaller towns around Regina value support that does not require anyone local to know.",
    ],
    resources: [...skResources, ...caBase],
    faq: [
      { question: "Can we get help without anyone in town knowing?", answer: "Yes. Coaching is private and by phone or video. Family Squares is on Zoom and you can listen without speaking." },
      { question: "What time is Family Squares in Regina?", answer: `The free Monday Zoom meeting starts at ${canadaMeetingTime("SK")}.` },
    ],
    nearby: ["/saskatchewan/saskatoon", "/manitoba/winnipeg", "/saskatchewan-family-support"],
  },
  {
    path: "/manitoba/winnipeg",
    seoTitle: "Addiction Intervention & Family Help in Winnipeg, MB",
    metaDescription: "Winnipeg families dealing with addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning with a certified interventionist.",
    kind: "city", country: "CA", hub: "western-canada",
    name: "Winnipeg", region: "Manitoba", regionAbbr: "MB", regionPath: "/manitoba-family-support",
    h1: "Addiction intervention and family support in Winnipeg, Manitoba",
    intro: "Winnipeg families dealing with meth, alcohol or opioids often say the hardest part is not knowing what to do between crises. Sober Helpline helps with that in-between time: a free weekly family meeting on Zoom, private coaching to set boundaries that hold, and intervention planning when it is time.",
    meetingTime: canadaMeetingTime("MB"),
    localContext: [
      "Meth-related psychosis and aggression are frightening for families. Safety comes first, and coaching covers when to call 911 and when to step back.",
      "Winnipeg is the hub for families across Manitoba and northwestern Ontario, so many families are planning from a distance.",
      "Long winters and isolation can make relapse warning signs harder to see.",
    ],
    resources: [...caBase],
    faq: [
      { question: "What time is Family Squares in Winnipeg?", answer: `The free Monday Zoom meeting starts at ${canadaMeetingTime("MB")}.` },
      { question: "My loved one has been violent while using. Should we do an intervention?", answer: "Safety comes first. If anyone is in danger, call 911. A professional interventionist will assess safety risks before recommending any family conversation." },
    ],
    nearby: ["/saskatchewan/regina", "/minnesota/minneapolis", "/manitoba-family-support"],
  },

  // ---------------------------------------------------------------------------
  // Remaining western U.S. states
  // ---------------------------------------------------------------------------
  {
    path: "/montana-family-support",
    seoTitle: "Addiction Intervention & Family Support in Montana",
    metaDescription: "Help for Montana families when a loved one has an addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning by phone or video.",
    kind: "region", country: "US", hub: "western-us",
    name: "Montana", region: "Montana", regionAbbr: "MT",
    h1: "Addiction intervention and family support in Montana",
    intro: "In Montana, help can be a long drive away. Families on ranches, reservations and in small towns often have to plan treatment in Billings, Missoula or out of state, and they have to plan it while dealing with a culture that says you handle your own problems. Sober Helpline helps Montana families get support without the drive.",
    meetingTime: "8:00 PM Mountain Time in Montana (7:00 PM Pacific)",
    localContext: [
      "Methamphetamine and alcohol are the two substances Montana families raise most, and each calls for a different safety plan.",
      "Families in tribal communities may also have options through tribal health programs and the Indian Health Service.",
      "Choosing between an in-state program and one in a neighboring state depends on level of care, insurance and what happens after discharge.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Montana?", answer: "Monday at 8:00 PM Mountain Time, which is 7:00 PM Pacific. It is free and on Zoom." },
      { question: "Can you help a Montana family plan an intervention?", answer: "Yes. Planning happens by phone and video with Matt Brown, a Certified Intervention Professional based in Oregon. In-person interventions are arranged through Freedom Interventions, which works with families nationwide." },
    ],
    nearby: ["/montana/billings", "/montana/missoula", "/montana/bozeman", "/idaho-family-support", "/wyoming-family-support"],
  },
  {
    path: "/wyoming-family-support",
    seoTitle: "Addiction Intervention & Family Support in Wyoming",
    metaDescription: "Wyoming families dealing with a loved one's addiction: free Monday Family Squares on Zoom, coaching by phone or video, and intervention planning.",
    kind: "region", country: "US", hub: "western-us",
    name: "Wyoming", region: "Wyoming", regionAbbr: "WY",
    h1: "Addiction intervention and family support in Wyoming",
    intro: "Wyoming has the smallest population of any state, and that shows up in addiction care: fewer local programs, long distances and a lot of families who feel like the only ones going through this. Sober Helpline connects Wyoming families with other families every Monday and helps them build a plan, including an intervention when it is needed.",
    meetingTime: "8:00 PM Mountain Time in Wyoming (7:00 PM Pacific)",
    localContext: [
      "Many Wyoming families end up looking at residential programs in Colorado, Utah, Montana or farther away. Choosing well matters more than choosing fast.",
      "Energy, mining and ranch work can mean long stretches away from home, which makes it hard to see the problem and hard to set boundaries.",
      "In small towns, privacy is a real concern. Phone and video coaching keeps your family's business your own.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Wyoming?", answer: "Monday at 8:00 PM Mountain Time (7:00 PM Pacific), free on Zoom." },
      { question: "There are no good programs near us. What do we do?", answer: "Coaching helps you compare programs in other states by level of care, insurance and aftercare, and plan travel before anyone talks to your loved one." },
    ],
    nearby: ["/wyoming/cheyenne", "/wyoming/casper", "/colorado-family-support", "/montana-family-support", "/utah-family-support"],
  },
  {
    path: "/alaska-family-support",
    seoTitle: "Addiction Intervention & Family Support in Alaska",
    metaDescription: "Alaska families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning that accounts for travel.",
    kind: "region", country: "US", hub: "western-us",
    name: "Alaska", region: "Alaska", regionAbbr: "AK",
    h1: "Addiction intervention and family support in Alaska",
    intro: "For many Alaska families, getting a loved one to treatment means a flight. Communities off the road system may have no local program at all, and some families look to programs in the Lower 48. Sober Helpline helps Alaska families plan treatment, travel and the family conversation together, by phone or video.",
    meetingTime: "6:00 PM Alaska Time (7:00 PM Pacific)",
    localContext: [
      "Alcohol has a long and painful history in many Alaska communities, and some communities have voted to limit alcohol sales or possession under local option laws.",
      "When treatment means leaving home, the plan has to cover flights, who goes along, and what happens when your loved one comes back.",
      "Families in Alaska Native communities may also have options through tribal health organizations.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Alaska?", answer: "Monday at 6:00 PM Alaska Time, which is 7:00 PM Pacific. It is free and on Zoom." },
      { question: "Should we send our loved one to a program in the Lower 48?", answer: "Sometimes it is the right call and sometimes it makes aftercare harder. Coaching helps you weigh the level of care, insurance and what support will be in place when they come home." },
    ],
    nearby: ["/alaska/anchorage", "/alaska/fairbanks", "/washington-family-support", "/washington/seattle"],
  },
  {
    path: "/hawaii-family-support",
    seoTitle: "Addiction Intervention & Family Support in Hawaii",
    metaDescription: "Hawaii families dealing with addiction: free Monday Family Squares on Zoom, coaching by phone or video, and intervention planning, including mainland treatment.",
    kind: "region", country: "US", hub: "western-us",
    name: "Hawaii", region: "Hawaii", regionAbbr: "HI",
    h1: "Addiction intervention and family support in Hawaii",
    intro: "On the islands, families often have to decide between a local program with a waitlist and a program on the mainland, an ocean away. Crystal meth, known locally as ice, and alcohol are the problems Hawaii families raise most. Sober Helpline helps island families get support and make a plan without leaving home.",
    meetingTime: "5:00 PM in winter and 4:00 PM in summer Hawaii time (7:00 PM Pacific)",
    localContext: [
      "Ohana runs deep. When everyone in an extended family helps in different ways, enabling can come from all sides. Getting the family aligned comes first.",
      "Mainland treatment can be the right move, but families need a plan for flights, aftercare and the return home.",
      "Families on neighbor islands may have even fewer local options than Oahu.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Hawaii?", answer: "Family Squares is Monday at 7:00 PM Pacific. Hawaii does not change its clocks, so that is 5:00 PM in winter and 4:00 PM in summer." },
      { question: "Can you help us choose between local and mainland treatment?", answer: "Yes. That is one of the most common questions island families bring to coaching." },
    ],
    nearby: ["/hawaii/honolulu", "/california-family-support", "/california/los-angeles"],
  },

  // ---------------------------------------------------------------------------
  // Cities in the remaining western states
  // ---------------------------------------------------------------------------
  {
    path: "/montana/billings",
    seoTitle: "Addiction Intervention & Family Help in Billings, Montana",
    metaDescription: "Billings families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning by phone or video.",
    kind: "city", country: "US", hub: "western-us",
    name: "Billings", region: "Montana", regionAbbr: "MT", regionPath: "/montana-family-support",
    h1: "Addiction intervention and family support in Billings, Montana",
    intro: "Billings is the largest city in Montana and the place many families across eastern Montana and northern Wyoming turn when a loved one needs help. Sober Helpline gives Billings families a free weekly meeting with other families, private coaching, and intervention planning when your loved one keeps refusing treatment.",
    meetingTime: "8:00 PM Mountain Time in Billings (7:00 PM Pacific)",
    localContext: [
      "Meth is the drug Billings families raise most often, and it can bring paranoia and aggression that change the safety plan.",
      "Families from surrounding ranch and reservation communities often rely on Billings for services and need help planning the logistics.",
      "Oil field and trucking schedules can hide a drinking problem for weeks at a time.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Billings?", answer: "Monday at 8:00 PM Mountain Time (7:00 PM Pacific), free on Zoom." },
      { question: "Can we do an intervention in Billings?", answer: "Planning happens by phone and video with Matt Brown. In-person interventions are arranged through Freedom Interventions, which works with families nationwide; ask them about travel to Billings." },
    ],
    nearby: ["/montana/bozeman", "/montana/missoula", "/wyoming/casper", "/montana-family-support"],
  },
  {
    path: "/montana/missoula",
    seoTitle: "Addiction Intervention & Family Help in Missoula, Montana",
    metaDescription: "Missoula families: free Monday Family Squares on Zoom, private coaching, and intervention planning when a loved one with an addiction refuses help.",
    kind: "city", country: "US", hub: "western-us",
    name: "Missoula", region: "Montana", regionAbbr: "MT", regionPath: "/montana-family-support",
    h1: "Addiction intervention and family support in Missoula, Montana",
    intro: "Missoula is a college town and an outdoors town, and both can make heavy drinking look normal. Parents of students and young adults often see the problem from far away. Sober Helpline helps Missoula families, and parents of loved ones living in Missoula, get support and build a plan.",
    meetingTime: "8:00 PM Mountain Time in Missoula (7:00 PM Pacific)",
    localContext: [
      "Many families are parents of a University of Montana student or a young adult who stayed after school. Supporting someone from a distance takes a specific plan.",
      "Bar culture and outdoor recreation can blur the line between social drinking and a problem.",
      "Families in western Montana sometimes look to programs in Washington, Idaho or Oregon as well as in-state.",
    ],
    resources: [...usBase],
    faq: [
      { question: "My adult child lives in Missoula and I live out of state. Can you help?", answer: "Yes. Coaching is by phone and video, wherever you are. Many parents coach from a distance." },
      { question: "Is there a free option?", answer: "Yes. Family Squares is free every Monday at 8:00 PM Mountain Time on Zoom." },
    ],
    nearby: ["/montana/bozeman", "/montana/billings", "/idaho/coeur-d-alene", "/washington/spokane"],
  },
  {
    path: "/montana/bozeman",
    seoTitle: "Addiction Intervention & Family Help in Bozeman, Montana",
    metaDescription: "Bozeman and Gallatin Valley families: free Monday Family Squares on Zoom, private coaching, and addiction intervention planning by phone or video.",
    kind: "city", country: "US", hub: "western-us",
    name: "Bozeman", region: "Montana", regionAbbr: "MT", regionPath: "/montana-family-support",
    h1: "Addiction intervention and family support in Bozeman, Montana",
    intro: "Bozeman has grown fast, and many families here are new to the area, without the network of friends and relatives they would lean on back home. When a loved one's drinking or drug use gets serious, Sober Helpline gives Bozeman families support every Monday and a plan they can act on.",
    meetingTime: "8:00 PM Mountain Time in Bozeman (7:00 PM Pacific)",
    localContext: [
      "Families who moved for work or lifestyle often feel isolated when addiction shows up. Weekly support with other families helps.",
      "Montana State students and young workers in the service and ski industries can slide into heavy use that looks like part of the lifestyle.",
      "Well-off families sometimes have the means to rescue a loved one again and again. Coaching helps families stop paying for the problem.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Bozeman?", answer: "Monday at 8:00 PM Mountain Time, free on Zoom." },
      { question: "We keep bailing him out. How do we stop?", answer: "Start with the enabling self-assessment and Family Squares. Coaching then helps your family agree on boundaries and what you will do if they are tested." },
    ],
    nearby: ["/montana/billings", "/montana/missoula", "/wyoming/casper", "/montana-family-support"],
  },
  {
    path: "/wyoming/cheyenne",
    seoTitle: "Addiction Intervention & Family Help in Cheyenne, Wyoming",
    metaDescription: "Cheyenne families dealing with addiction: free Monday Family Squares on Zoom, coaching by phone or video, and intervention planning.",
    kind: "city", country: "US", hub: "western-us",
    name: "Cheyenne", region: "Wyoming", regionAbbr: "WY", regionPath: "/wyoming-family-support",
    h1: "Addiction intervention and family support in Cheyenne, Wyoming",
    intro: "Cheyenne families are close to the Colorado Front Range, and many end up comparing programs in Fort Collins and Denver with what is available at home. Sober Helpline helps Cheyenne families sort through options, get support every week, and plan an intervention if their loved one will not accept help.",
    meetingTime: "8:00 PM Mountain Time in Cheyenne (7:00 PM Pacific)",
    localContext: [
      "Military families connected to F.E. Warren Air Force Base face extra worries about careers, deployments and coverage. Our TRICARE guide covers what insurance pays for.",
      "Being next to Colorado means more choices, and more marketing. Families need help comparing programs on substance, not advertising.",
      "State government and office jobs can keep a drinking problem hidden for years.",
    ],
    resources: [...usBase],
    faq: [
      { question: "Should we look at programs in Colorado?", answer: "Maybe. Coaching helps you compare level of care, insurance networks and aftercare so you choose based on fit, not distance alone." },
      { question: "What time is Family Squares in Cheyenne?", answer: "Monday at 8:00 PM Mountain Time, free on Zoom." },
    ],
    nearby: ["/colorado/fort-collins", "/colorado/denver", "/wyoming/casper", "/wyoming-family-support"],
  },
  {
    path: "/wyoming/casper",
    seoTitle: "Addiction Intervention & Family Help in Casper, Wyoming",
    metaDescription: "Casper and central Wyoming families: free Monday Family Squares on Zoom, private coaching, and intervention planning when a loved one refuses treatment.",
    kind: "city", country: "US", hub: "western-us",
    name: "Casper", region: "Wyoming", regionAbbr: "WY", regionPath: "/wyoming-family-support",
    h1: "Addiction intervention and family support in Casper, Wyoming",
    intro: "Casper sits in the middle of Wyoming's energy country, and families here know the boom-and-bust cycle that can come with it: good money, long hours, and drinking or drug use that gets out of hand. Sober Helpline helps Casper families get steady support and a clear plan.",
    meetingTime: "8:00 PM Mountain Time in Casper (7:00 PM Pacific)",
    localContext: [
      "Oil and gas schedules can mean a loved one is gone for weeks and then home with cash and time on their hands.",
      "Families from across central Wyoming come to Casper for services, but residential treatment often means travelling out of state.",
      "In tight-knit communities, families worry about being talked about. Phone and video support stays private.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Casper?", answer: "Monday at 8:00 PM Mountain Time (7:00 PM Pacific), free on Zoom." },
      { question: "Can we plan an intervention in Casper?", answer: "Yes. Planning happens by phone and video. In-person interventions are arranged through Freedom Interventions; ask them about travel to Casper." },
    ],
    nearby: ["/wyoming/cheyenne", "/montana/billings", "/colorado/denver", "/wyoming-family-support"],
  },
  {
    path: "/alaska/anchorage",
    seoTitle: "Addiction Intervention & Family Help in Anchorage, Alaska",
    metaDescription: "Anchorage families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning by phone or video.",
    kind: "city", country: "US", hub: "western-us",
    name: "Anchorage", region: "Alaska", regionAbbr: "AK", regionPath: "/alaska-family-support",
    h1: "Addiction intervention and family support in Anchorage, Alaska",
    intro: "Anchorage is where much of Alaska comes for care, so families here often help relatives from the rest of the state as well as their own household. Sober Helpline gives Anchorage families support every Monday, private coaching, and help planning an intervention and the travel that may come with treatment.",
    meetingTime: "6:00 PM Alaska Time in Anchorage (7:00 PM Pacific)",
    localContext: [
      "Families often weigh a program in Anchorage against one in Washington, Oregon or elsewhere in the Lower 48.",
      "Dark winters and isolation can deepen drinking and depression at the same time.",
      "Relatives from rural communities may arrive in Anchorage for treatment with little support nearby. Families need a plan for that too.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Anchorage?", answer: "Monday at 6:00 PM Alaska Time, which is 7:00 PM Pacific. It is free and on Zoom." },
      { question: "Can you help us plan treatment out of state?", answer: "Yes. Coaching covers choosing a program, insurance questions, travel and the plan for coming home." },
    ],
    nearby: ["/alaska/fairbanks", "/alaska-family-support", "/washington/seattle"],
  },
  {
    path: "/alaska/fairbanks",
    seoTitle: "Addiction Intervention & Family Help in Fairbanks, Alaska",
    metaDescription: "Fairbanks and Interior Alaska families: free Monday Family Squares on Zoom, coaching by phone or video, and intervention planning for a loved one.",
    kind: "city", country: "US", hub: "western-us",
    name: "Fairbanks", region: "Alaska", regionAbbr: "AK", regionPath: "/alaska-family-support",
    h1: "Addiction intervention and family support in Fairbanks, Alaska",
    intro: "Fairbanks families live with long winters, long distances and fewer local options than Anchorage. When a loved one's addiction gets worse, getting help often means a drive or a flight. Sober Helpline helps Interior Alaska families get support and a plan without leaving home.",
    meetingTime: "6:00 PM Alaska Time in Fairbanks (7:00 PM Pacific)",
    localContext: [
      "Military families connected to Fort Wainwright and Eielson have their own coverage and career questions. Our TRICARE guide explains what is covered.",
      "Extreme cold and darkness raise the stakes: a loved one who is intoxicated outside in winter is a safety emergency. Call 911.",
      "Families from villages across the Interior often come through Fairbanks, and planning for their return home matters as much as treatment.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Fairbanks?", answer: "Monday at 6:00 PM Alaska Time (7:00 PM Pacific), free on Zoom." },
      { question: "Is there help for military families in Fairbanks?", answer: "Yes. Coaching is open to any family. Our guide to TRICARE coverage for rehab explains what military insurance typically covers." },
    ],
    nearby: ["/alaska/anchorage", "/alaska-family-support"],
  },
  {
    path: "/hawaii/honolulu",
    seoTitle: "Addiction Intervention & Family Help in Honolulu, Hawaii",
    metaDescription: "Honolulu and Oahu families: free Monday Family Squares on Zoom, private coaching, and intervention planning, including help weighing mainland treatment.",
    kind: "city", country: "US", hub: "western-us",
    name: "Honolulu", region: "Hawaii", regionAbbr: "HI", regionPath: "/hawaii-family-support",
    h1: "Addiction intervention and family support in Honolulu, Hawaii",
    intro: "Honolulu families dealing with ice, alcohol or opioids often face a hard choice: wait for a local bed or send a loved one to the mainland. Sober Helpline helps Oahu families think that through, get support from other families every week, and plan an intervention when a loved one keeps refusing help.",
    meetingTime: "5:00 PM in winter and 4:00 PM in summer Hawaii time (7:00 PM Pacific)",
    localContext: [
      "High living costs mean many adult children live at home. Families need house rules and boundaries that protect everyone, including kūpuna and keiki.",
      "Military families on Oahu have their own coverage and career questions. Our TRICARE guide explains what is covered.",
      "If you choose mainland treatment, plan aftercare on Oahu before your loved one flies home.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Honolulu?", answer: "Monday at 7:00 PM Pacific, which is 5:00 PM in winter and 4:00 PM in summer in Honolulu." },
      { question: "Is mainland treatment better?", answer: "Not automatically. It can be the right fit, but aftercare at home matters just as much. Coaching helps you weigh both." },
    ],
    nearby: ["/hawaii-family-support", "/california/los-angeles", "/california/san-diego"],
  },
  {
    path: "/california/san-diego",
    seoTitle: "Addiction Intervention & Family Help in San Diego, CA",
    metaDescription: "San Diego families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning with a certified expert.",
    kind: "city", country: "US", hub: "western-us",
    name: "San Diego", region: "California", regionAbbr: "CA", regionPath: "/california-family-support",
    h1: "Addiction intervention and family support in San Diego, California",
    intro: "San Diego is a military town, a border town and a beach town, and families here bring all three to the table when a loved one is struggling. Southern California also has one of the busiest private treatment markets in the country. Sober Helpline helps San Diego families cut through it and build a plan.",
    meetingTime: "7:00 PM Pacific, the same time as San Diego",
    localContext: [
      "Military and veteran families often have questions about TRICARE, careers and confidentiality. Our TRICARE guide explains what is covered.",
      "Fentanyl in the local drug supply means every family should have naloxone and an overdose plan.",
      "With so many programs advertising, families should ask about licensing, staff credentials and aftercare before they commit.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in San Diego?", answer: "Monday at 7:00 PM Pacific, free on Zoom." },
      { question: "How do we know a San Diego rehab is legitimate?", answer: "Check state licensing, ask who provides clinical care, and be wary of anyone who offers free travel or housing to get your loved one in the door. Our guide to questions to ask a treatment center covers the rest." },
    ],
    nearby: ["/california/orange-county", "/california/riverside", "/california/los-angeles", "/california-family-support"],
  },
  {
    path: "/california/fresno",
    seoTitle: "Addiction Intervention & Family Help in Fresno, California",
    metaDescription: "Fresno and Central Valley families: free Monday Family Squares on Zoom, coaching by phone or video, and intervention planning for a loved one.",
    kind: "city", country: "US", hub: "western-us",
    name: "Fresno", region: "California", regionAbbr: "CA", regionPath: "/california-family-support",
    h1: "Addiction intervention and family support in Fresno, California",
    intro: "Families in Fresno and the Central Valley often have fewer specialized options close to home than families in the Bay Area or Los Angeles, and they end up driving hours for treatment. Sober Helpline helps Valley families get support every Monday and build a plan, without the drive.",
    meetingTime: "7:00 PM Pacific, the same time as Fresno",
    localContext: [
      "Meth and fentanyl are both serious concerns in the Valley, and each needs its own safety plan.",
      "Agricultural and shift work can make it hard to attend in-person meetings. Zoom and phone support fit around work.",
      "Many families compare local outpatient care with residential programs in the Bay Area, Sacramento or Southern California.",
    ],
    resources: [...usBase],
    faq: [
      { question: "Is Family Squares free for Fresno families?", answer: "Yes. It is free every Monday at 7:00 PM Pacific on Zoom." },
      { question: "Should we drive to a program in another city?", answer: "Sometimes. Coaching helps you compare level of care, insurance and aftercare so the choice fits your family." },
    ],
    nearby: ["/california/sacramento", "/california/san-jose", "/california/los-angeles", "/california-family-support"],
  },
  {
    path: "/california/riverside",
    seoTitle: "Addiction Intervention & Family Help in Riverside, CA",
    metaDescription: "Riverside and Inland Empire families: free Monday Family Squares on Zoom, private coaching, and intervention planning when a loved one refuses help.",
    kind: "city", country: "US", hub: "western-us",
    name: "Riverside", region: "California", regionAbbr: "CA", regionPath: "/california-family-support",
    h1: "Addiction intervention and family support in Riverside and the Inland Empire",
    intro: "Inland Empire families often have long commutes, packed schedules and a loved one whose drinking or drug use is getting worse. With Orange County, Los Angeles and the desert all nearby, there is no shortage of programs, and no shortage of sales pitches. Sober Helpline helps Riverside families slow down and choose well.",
    meetingTime: "7:00 PM Pacific, the same time as Riverside",
    localContext: [
      "Long commutes leave little time for in-person meetings. Family Squares runs on Zoom on Monday evenings.",
      "Aggressive treatment marketing is common in Southern California. Never accept free travel, housing or cash to send a loved one to a program.",
      "Meth and fentanyl are both common concerns, and a family safety plan should include naloxone.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in the Inland Empire?", answer: "Monday at 7:00 PM Pacific, free on Zoom." },
      { question: "A program offered to pay for my son's flight. Is that okay?", answer: "Be very careful. Offers of free travel or housing can be a sign of patient brokering. Ask about licensing and clinical staff, and talk it over in coaching before you agree." },
    ],
    nearby: ["/california/orange-county", "/california/san-diego", "/california/los-angeles", "/california/long-beach"],
  },
  {
    path: "/colorado/boulder",
    seoTitle: "Addiction Intervention & Family Help in Boulder, Colorado",
    metaDescription: "Boulder families: free Monday Family Squares on Zoom, private coaching, and addiction intervention planning by phone or video with a certified interventionist.",
    kind: "city", country: "US", hub: "western-us",
    name: "Boulder", region: "Colorado", regionAbbr: "CO", regionPath: "/colorado-family-support",
    h1: "Addiction intervention and family support in Boulder, Colorado",
    intro: "Boulder is a university town in a state with legal cannabis and regulated psilocybin, and families here often struggle to tell where use ends and a problem begins. Sober Helpline helps Boulder families, and parents of CU students, see the pattern clearly and decide what to do.",
    meetingTime: "8:00 PM Mountain Time in Boulder (7:00 PM Pacific)",
    localContext: [
      "When substances are legal, families hear that it is no big deal. Legal does not mean safe for someone whose life is coming apart.",
      "High-potency cannabis can bring cannabis hyperemesis syndrome and psychosis in some people. Both are reasons to get a medical opinion.",
      "Parents of college students often coach from another state. Supporting from a distance needs a plan.",
    ],
    resources: [...usBase],
    faq: [
      { question: "My daughter says weed is legal so it is fine. What do I say?", answer: "Focus on what you see, not the law: grades, money, mood, health. Our guide on how to talk to a loved one about addiction has scripts that keep the conversation from turning into a debate." },
      { question: "What time is Family Squares in Boulder?", answer: "Monday at 8:00 PM Mountain Time, free on Zoom." },
    ],
    nearby: ["/colorado/denver", "/colorado/fort-collins", "/colorado/colorado-springs", "/colorado-family-support"],
  },
  {
    path: "/utah/st-george",
    seoTitle: "Addiction Intervention & Family Help in St. George, Utah",
    metaDescription: "St. George and southern Utah families: free Monday Family Squares on Zoom, private coaching, and intervention planning for a loved one's addiction.",
    kind: "city", country: "US", hub: "western-us",
    name: "St. George", region: "Utah", regionAbbr: "UT", regionPath: "/utah-family-support",
    h1: "Addiction intervention and family support in St. George, Utah",
    intro: "St. George has grown quickly, drawing retirees and young families alike, and it sits close to Las Vegas. In close-knit, faith-centered communities, families often feel extra pressure to keep addiction private. Sober Helpline gives southern Utah families a confidential place to start and a plan to move forward.",
    meetingTime: "8:00 PM Mountain Time in St. George (7:00 PM Pacific)",
    localContext: [
      "Shame and secrecy keep many families from asking for help. Support does not mean anyone else has to know.",
      "Older adults can develop problems with alcohol or prescription medications that look like normal aging.",
      "Southern Utah has a number of private treatment programs, so families need help judging quality and fit.",
    ],
    resources: [...usBase],
    faq: [
      { question: "We are embarrassed. Is this confidential?", answer: "Coaching is private and by phone or video. On Family Squares you can keep your camera off and just listen." },
      { question: "What time is Family Squares in St. George?", answer: "Monday at 8:00 PM Mountain Time, free on Zoom." },
    ],
    nearby: ["/utah/provo", "/utah/salt-lake-city", "/nevada/las-vegas", "/utah-family-support"],
  },
  {
    path: "/idaho/coeur-d-alene",
    seoTitle: "Addiction Intervention & Family Help in Coeur d'Alene, Idaho",
    metaDescription: "Coeur d'Alene and North Idaho families: free Monday Family Squares on Zoom, private coaching, and intervention planning by phone or video.",
    kind: "city", country: "US", hub: "western-us",
    name: "Coeur d'Alene", region: "Idaho", regionAbbr: "ID", regionPath: "/idaho-family-support",
    h1: "Addiction intervention and family support in Coeur d'Alene, Idaho",
    intro: "North Idaho runs on Pacific time and often looks to Spokane for services. Families in Coeur d'Alene and the surrounding lake towns may be torn between Idaho and Washington programs, insurance networks and rules. Sober Helpline helps North Idaho families sort it out and build a plan.",
    meetingTime: "7:00 PM Pacific, the same time as Coeur d'Alene",
    localContext: [
      "Crossing the state line for treatment can change what insurance covers. Verify benefits before you commit.",
      "Summer tourism and lake culture can make heavy drinking look normal.",
      "Rural families in the Panhandle often have long drives to any program.",
    ],
    resources: [...usBase],
    faq: [
      { question: "Should we use a program in Spokane?", answer: "Maybe. Check your insurance network first, then compare level of care and aftercare. Coaching helps you weigh it." },
      { question: "What time is Family Squares in Coeur d'Alene?", answer: "Monday at 7:00 PM Pacific, the same local time. It is free on Zoom." },
    ],
    nearby: ["/washington/spokane", "/idaho/boise", "/montana/missoula", "/idaho-family-support"],
  },

  // ---------------------------------------------------------------------------
  // Large U.S. metros outside the West
  // ---------------------------------------------------------------------------
  {
    path: "/new-york/new-york-city",
    seoTitle: "Addiction Intervention & Family Help in New York City",
    metaDescription: "NYC families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning with a certified interventionist.",
    kind: "city", country: "US", hub: "us-cities",
    name: "New York City", region: "New York", regionAbbr: "NY",
    h1: "Addiction intervention and family support in New York City",
    intro: "New York City has more treatment options than almost anywhere, and that is part of the problem. Families in all five boroughs tell us they spend weeks on the phone sorting programs, insurance networks and waitlists while things get worse at home. Sober Helpline helps New York families cut through the noise and act.",
    meetingTime: "10:00 PM Eastern (7:00 PM Pacific)",
    localContext: [
      "Many families look at programs upstate or out of state. Coaching helps you compare level of care and aftercare, not just location.",
      "High-pressure careers in finance, law and media can hide a serious addiction behind a functioning life.",
      "Fentanyl is in much of the drug supply. Every family should have naloxone and know how to use it.",
    ],
    resources: [{ name: "New York HOPEline (OASAS)", description: "Free, confidential help 24/7 for substance use and problem gambling in New York State. Call or text HOPENY (467369).", phone: "1-877-846-7369", url: "https://oasas.ny.gov/HOPELine" }, ...usBase],
    faq: [
      { question: "What time is Family Squares in New York?", answer: "Monday at 10:00 PM Eastern, which is 7:00 PM Pacific. It is free on Zoom. Private coaching is booked by appointment." },
      { question: "Can you help with an intervention in New York City?", answer: "Planning happens by phone and video with Matt Brown, a Certified Intervention Professional. In-person interventions are arranged through Freedom Interventions, which works with families nationwide; ask them about availability in New York." },
    ],
    nearby: ["/pennsylvania/philadelphia", "/massachusetts/boston", "/district-of-columbia/washington-dc"],
  },
  {
    path: "/illinois/chicago",
    seoTitle: "Addiction Intervention & Family Help in Chicago, Illinois",
    metaDescription: "Chicago families dealing with a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning by phone or video.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Chicago", region: "Illinois", regionAbbr: "IL",
    h1: "Addiction intervention and family support in Chicago, Illinois",
    intro: "From the city to the collar counties, Chicago-area families often feel they are on their own once a loved one's addiction is out in the open. Sober Helpline gives Chicago families a free weekly meeting with other families, private coaching, and intervention planning when a loved one keeps refusing help.",
    meetingTime: "9:00 PM Central (7:00 PM Pacific)",
    localContext: [
      "Suburban families often discover the problem late, after a DUI, a school call or an overdose scare.",
      "Fentanyl and heroin remain serious risks in the region. Keep naloxone at home.",
      "There are many programs in the area, and families benefit from comparing them on licensing, clinical staff and aftercare.",
    ],
    resources: [{ name: "Illinois Helpline for Opioids & Other Substances", description: "Free, confidential help 24/7 to find treatment in Illinois. Not affiliated with any treatment program.", phone: "1-833-234-6343", url: "https://helplineil.org" }, ...usBase],
    faq: [
      { question: "What time is Family Squares in Chicago?", answer: "Monday at 9:00 PM Central, which is 7:00 PM Pacific. It is free on Zoom." },
      { question: "Can we do an intervention in Chicago?", answer: "Yes. Planning happens by phone and video. In-person interventions are arranged through Freedom Interventions; ask them about availability in Chicago." },
    ],
    nearby: ["/minnesota/minneapolis", "/michigan/detroit", "/missouri/st-louis", "/ohio/columbus"],
  },
  {
    path: "/georgia/atlanta",
    seoTitle: "Addiction Intervention & Family Help in Atlanta, Georgia",
    metaDescription: "Atlanta families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and planning with a certified interventionist.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Atlanta", region: "Georgia", regionAbbr: "GA",
    h1: "Addiction intervention and family support in Atlanta, Georgia",
    intro: "Metro Atlanta sprawls across many counties, and families can spend as much time in traffic as they do getting answers. When a loved one's drinking or drug use takes over, Sober Helpline gives Atlanta families support from home every Monday and a plan they can carry out.",
    meetingTime: "10:00 PM Eastern (7:00 PM Pacific)",
    localContext: [
      "Faith communities are often the first place Atlanta families turn. Spiritual support helps, and most families also need a practical plan.",
      "Many families send a loved one to a program elsewhere in the Southeast. Plan aftercare in Atlanta before discharge.",
      "Fentanyl has made every relapse more dangerous. Keep naloxone at home.",
    ],
    resources: [...usBase],
    faq: [
      { question: "What time is Family Squares in Atlanta?", answer: "Monday at 10:00 PM Eastern (7:00 PM Pacific), free on Zoom." },
      { question: "Can a professional interventionist help us in Atlanta?", answer: "Yes. Planning is by phone and video. In-person interventions are arranged through Freedom Interventions; ask them about availability in Atlanta." },
    ],
    nearby: ["/tennessee/nashville", "/north-carolina/charlotte", "/florida/tampa", "/florida/miami"],
  },
  {
    path: "/florida/miami",
    seoTitle: "Addiction Intervention & Family Help in Miami, Florida",
    metaDescription: "Miami and South Florida families: free Monday Family Squares, private coaching, intervention planning, and help avoiding patient brokering in treatment.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Miami", region: "Florida", regionAbbr: "FL",
    h1: "Addiction intervention and family support in Miami and South Florida",
    intro: "South Florida is home to good treatment programs and to some of the most aggressive treatment marketing in the country. Families in Miami, Fort Lauderdale and Palm Beach need to know the difference. Sober Helpline takes no referral fees from treatment programs, and helps South Florida families choose a plan on the merits.",
    meetingTime: "10:00 PM Eastern (7:00 PM Pacific)",
    localContext: [
      "Florida law prohibits patient brokering: paying or receiving kickbacks for referring patients. Be wary of free flights, free rent or cash offered to get a loved one into a program or sober home.",
      "Some young adults cycle from program to sober home to relapse and back again. Families need a plan that breaks the cycle.",
      "Party and nightlife culture can make cocaine and heavy drinking look normal.",
    ],
    legalNote: "Florida's Marchman Act lets a family member petition a court for involuntary assessment and stabilization of someone whose substance use meets specific legal criteria. It is a court process with real limits. Talk to a Florida attorney or the clerk of court before relying on it.",
    resources: [...usBase],
    faq: [
      { question: "What is the Marchman Act?", answer: "It is a Florida law that allows a family member to ask a court for involuntary assessment and stabilization of someone with a substance use problem, if specific criteria are met. Most families still aim for a voluntary yes through an intervention." },
      { question: "How do we avoid a bad South Florida rehab?", answer: "Never accept money, travel or housing in exchange for choosing a program. Check state licensing and accreditation, ask who provides clinical care, and ask what aftercare looks like." },
    ],
    nearby: ["/florida/tampa", "/georgia/atlanta", "/north-carolina/charlotte"],
  },
  {
    path: "/florida/tampa",
    seoTitle: "Addiction Intervention & Family Help in Tampa, Florida",
    metaDescription: "Tampa Bay families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning by phone or video.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Tampa", region: "Florida", regionAbbr: "FL",
    h1: "Addiction intervention and family support in Tampa Bay, Florida",
    intro: "Tampa Bay families include young adults, working parents and a large population of retirees, and addiction shows up differently in each. An adult child on opioids and a parent drinking alone at home need different plans. Sober Helpline helps Tampa, St. Petersburg and Clearwater families build the right one.",
    meetingTime: "10:00 PM Eastern (7:00 PM Pacific)",
    localContext: [
      "Alcohol and prescription medication problems in older adults are easy to miss and can be dangerous together.",
      "Adult children worried about an aging parent's drinking need a different conversation than parents worried about a teen.",
      "Florida's treatment industry includes aggressive marketers. Never accept travel, housing or cash in exchange for choosing a program.",
    ],
    legalNote: "Florida's Marchman Act allows a family member to petition a court for involuntary assessment and stabilization when specific criteria are met. Talk to a Florida attorney or the clerk of court before relying on it.",
    resources: [...usBase],
    faq: [
      { question: "My mother drinks every day. How do I bring it up?", answer: "Start with care and specifics, not labels. Our guide to talking to someone about their drinking walks through it, and alcohol withdrawal can be dangerous, so talk to her doctor before she stops suddenly." },
      { question: "What time is Family Squares in Tampa?", answer: "Monday at 10:00 PM Eastern (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/florida/miami", "/georgia/atlanta", "/north-carolina/charlotte"],
  },
  {
    path: "/massachusetts/boston",
    seoTitle: "Addiction Intervention & Family Help in Boston, MA",
    metaDescription: "Boston families: free Monday Family Squares on Zoom, private coaching, intervention planning, and what families should know about Section 35.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Boston", region: "Massachusetts", regionAbbr: "MA",
    h1: "Addiction intervention and family support in Boston, Massachusetts",
    intro: "Boston families have access to world-class medicine, and many still find that no one tells them what to do when a loved one says no to treatment. Sober Helpline helps Boston-area families with that part: support from other families every week, coaching, and intervention planning.",
    meetingTime: "10:00 PM Eastern (7:00 PM Pacific)",
    localContext: [
      "College students and young professionals in the area can hide heavy use behind a busy, successful life.",
      "Opioids and fentanyl remain serious risks across Massachusetts. Keep naloxone at home.",
      "Families often hear about Section 35 before anything else. It is one tool, not a plan.",
    ],
    legalNote: "Massachusetts Section 35 allows a family member, police officer or physician to petition a district court for involuntary treatment of someone whose substance use creates a likelihood of serious harm. It is a court process with limits, and families should understand what happens after the commitment ends.",
    resources: [{ name: "Massachusetts Substance Use Helpline", description: "Free, confidential help 24/7 to find treatment and recovery services in Massachusetts, by phone, text or chat.", phone: "1-800-327-5050", url: "https://helplinema.org" }, ...usBase],
    faq: [
      { question: "Should we use Section 35?", answer: "It can help in an emergency, but it is short-term and court-ordered. Many families do better with a planned intervention and treatment lined up in advance. Coaching helps you weigh both." },
      { question: "What time is Family Squares in Boston?", answer: "Monday at 10:00 PM Eastern (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/new-york/new-york-city", "/pennsylvania/philadelphia", "/district-of-columbia/washington-dc"],
  },
  {
    path: "/pennsylvania/philadelphia",
    seoTitle: "Addiction Intervention & Family Help in Philadelphia, PA",
    metaDescription: "Philadelphia families dealing with a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning by phone or video.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Philadelphia", region: "Pennsylvania", regionAbbr: "PA",
    h1: "Addiction intervention and family support in Philadelphia, Pennsylvania",
    intro: "Philadelphia families have watched the city's drug crisis on the news for years, and for many it is personal. When your own son, daughter or spouse is caught in it, you need more than headlines. Sober Helpline gives Philadelphia families weekly support, coaching and intervention planning.",
    meetingTime: "10:00 PM Eastern (7:00 PM Pacific)",
    localContext: [
      "Fentanyl, and drugs mixed with the animal sedative xylazine, have made the local supply more dangerous. Keep naloxone at home and know that xylazine wounds need medical care.",
      "Families in the suburbs and the city often face the same problem with very different resources.",
      "Choosing between local programs and treatment elsewhere depends on level of care and aftercare, not just distance.",
    ],
    legalNote: "Pennsylvania generally does not allow involuntary addiction treatment for adults. Act 53 allows parents to petition the court for assessment and treatment of a minor child. For adult loved ones, most families work toward a voluntary yes.",
    resources: [...usBase],
    faq: [
      { question: "Can we force our adult son into treatment in Pennsylvania?", answer: "In general, no. Pennsylvania's Act 53 applies to minors. For adults, a planned intervention with treatment arranged in advance is usually the best way to get a yes." },
      { question: "What time is Family Squares in Philadelphia?", answer: "Monday at 10:00 PM Eastern (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/new-york/new-york-city", "/district-of-columbia/washington-dc", "/massachusetts/boston", "/ohio/columbus"],
  },
  {
    path: "/district-of-columbia/washington-dc",
    seoTitle: "Addiction Intervention & Family Help in Washington, D.C.",
    metaDescription: "Washington, D.C. area families: free Monday Family Squares on Zoom, confidential coaching, and intervention planning when careers and clearances are a worry.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Washington, D.C.", region: "District of Columbia", regionAbbr: "DC",
    h1: "Addiction intervention and family support in Washington, D.C.",
    intro: "In the D.C. area, many families worry about a loved one's job as much as their health: a security clearance, a federal career or a public reputation. That fear keeps people from getting help. Sober Helpline gives D.C., Maryland and Northern Virginia families confidential support and a plan.",
    meetingTime: "10:00 PM Eastern (7:00 PM Pacific)",
    localContext: [
      "Fear about clearances and careers is common. Employee assistance programs and job protections are often stronger than families assume; our EAP guide explains how they work.",
      "High-functioning addiction is common in demanding professional jobs. Functioning is not the same as fine.",
      "Families across D.C., Maryland and Virginia face different rules and insurance networks. Coaching helps sort it out.",
    ],
    resources: [{ name: "DC Access HelpLine", description: "24/7 line staffed by behavioral health professionals who connect D.C. residents with care. 1-888-7WE-HELP.", phone: "1-888-793-4357", url: "https://dbh.dc.gov/service/access-helpline" }, ...usBase],
    faq: [
      { question: "Will treatment cost my husband his clearance?", answer: "We cannot give legal or employment advice. Many people get treatment and keep their jobs, and leaving addiction untreated often carries more risk. Talk with an employment attorney, and read our guides on EAPs and FMLA." },
      { question: "What time is Family Squares in D.C.?", answer: "Monday at 10:00 PM Eastern (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/pennsylvania/philadelphia", "/new-york/new-york-city", "/north-carolina/charlotte"],
  },
  {
    path: "/minnesota/minneapolis",
    seoTitle: "Addiction Intervention & Family Help in Minneapolis, MN",
    metaDescription: "Minneapolis and St. Paul families: free Monday Family Squares on Zoom, private coaching, and addiction intervention planning by phone or video.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Minneapolis", region: "Minnesota", regionAbbr: "MN",
    h1: "Addiction intervention and family support in Minneapolis and St. Paul",
    intro: "Minnesota is where the Minnesota Model of addiction treatment began, and the Twin Cities still have many programs. Families here are often well informed about treatment and still stuck on the hardest question: what to do when a loved one will not go. Sober Helpline helps Twin Cities families with that.",
    meetingTime: "9:00 PM Central (7:00 PM Pacific)",
    localContext: [
      "With many programs nearby, the challenge is choosing the right level of care, not finding a program.",
      "Long winters can deepen isolation, depression and drinking at the same time.",
      "Families who have been through treatment before often feel burned out. Their own support matters as much as their loved one's.",
    ],
    legalNote: "Minnesota's civil commitment law can apply to some people with a substance use disorder who pose a risk of harm. The process starts with county pre-petition screening. It is a legal process with limits; most families aim for a voluntary yes first.",
    resources: [...usBase],
    faq: [
      { question: "He has been to treatment three times. Is an intervention still worth it?", answer: "Often, yes. Repeated treatment usually means something about the plan needs to change, including what the family does. Coaching helps you figure out what." },
      { question: "What time is Family Squares in Minneapolis?", answer: "Monday at 9:00 PM Central (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/illinois/chicago", "/manitoba/winnipeg", "/missouri/kansas-city"],
  },
  {
    path: "/michigan/detroit",
    seoTitle: "Addiction Intervention & Family Help in Detroit, Michigan",
    metaDescription: "Detroit and Metro Detroit families: free Monday Family Squares on Zoom, private coaching, and intervention planning when a loved one refuses treatment.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Detroit", region: "Michigan", regionAbbr: "MI",
    h1: "Addiction intervention and family support in Detroit, Michigan",
    intro: "Metro Detroit families are tough, and many have been handling a loved one's addiction quietly for years. Toughing it out is not a plan. Sober Helpline gives Detroit-area families support every Monday, private coaching and intervention planning when a loved one keeps refusing help.",
    meetingTime: "10:00 PM Eastern (7:00 PM Pacific)",
    localContext: [
      "Many addictions in the region started with prescription pain medication after an injury, then moved to street opioids. Fentanyl makes every relapse more dangerous.",
      "Shift work and overtime can hide drinking until it shows up at work.",
      "Families in the suburbs and in the city often compare programs across Michigan and in nearby states.",
    ],
    resources: [...usBase],
    faq: [
      { question: "His addiction started with pain pills after an injury. Does that change things?", answer: "It changes the conversation, not the need for help. Many people with opioid use disorder benefit from medication treatment. Our guide to medication-assisted treatment explains the options." },
      { question: "What time is Family Squares in Detroit?", answer: "Monday at 10:00 PM Eastern (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/ohio/columbus", "/illinois/chicago", "/pennsylvania/philadelphia"],
  },
  {
    path: "/tennessee/nashville",
    seoTitle: "Addiction Intervention & Family Help in Nashville, TN",
    metaDescription: "Nashville families facing a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and planning with a certified interventionist.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Nashville", region: "Tennessee", regionAbbr: "TN",
    h1: "Addiction intervention and family support in Nashville, Tennessee",
    intro: "Nashville runs on music, tourism and nightlife, and that can make heavy drinking and drug use look like part of the job. Families of musicians, service workers and young professionals often see the problem long before their loved one does. Sober Helpline helps Nashville families act on what they see.",
    meetingTime: "9:00 PM Central (7:00 PM Pacific)",
    localContext: [
      "In the music and hospitality industries, late nights and free drinks are part of work. Families need boundaries that account for that.",
      "Fentanyl and counterfeit pills are serious risks. Keep naloxone at home.",
      "Middle Tennessee has many private programs, so families benefit from comparing them carefully.",
    ],
    resources: [{ name: "Tennessee REDLINE", description: "Free, confidential 24/7 referrals to addiction treatment in Tennessee, by call or text. Run by TAADAS for the state.", phone: "1-800-889-9789", url: "https://www.tn.gov/behavioral-health/substance-abuse-services/prevention/tennessee-redline.html" }, ...usBase],
    faq: [
      { question: "He says everyone in his industry drinks like this. How do we respond?", answer: "Focus on what you see in your family, not on what others do. Our guide to high-functioning addiction can help you name the pattern." },
      { question: "What time is Family Squares in Nashville?", answer: "Monday at 9:00 PM Central (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/georgia/atlanta", "/missouri/st-louis", "/north-carolina/charlotte"],
  },
  {
    path: "/north-carolina/charlotte",
    seoTitle: "Addiction Intervention & Family Help in Charlotte, NC",
    metaDescription: "Charlotte families dealing with a loved one's addiction: free Monday Family Squares on Zoom, private coaching, and intervention planning by phone or video.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Charlotte", region: "North Carolina", regionAbbr: "NC",
    h1: "Addiction intervention and family support in Charlotte, North Carolina",
    intro: "Charlotte has grown into a banking and business center, and many families here are dealing with a loved one who looks successful and is struggling in private. Sober Helpline helps Charlotte families see through the image, stop enabling, and plan an intervention when it is time.",
    meetingTime: "10:00 PM Eastern (7:00 PM Pacific)",
    localContext: [
      "High-functioning addiction is common in demanding finance and corporate jobs. A good salary can delay every natural consequence.",
      "Many families are new to the area and do not yet have a support network.",
      "Families often look at programs across the Carolinas and beyond. Plan aftercare in Charlotte before discharge.",
    ],
    resources: [...usBase],
    faq: [
      { question: "My wife is still doing well at work. Is it really a problem?", answer: "If drinking or drug use is hurting your family, your health or your trust, it is worth addressing. Our guide to high-functioning addiction explains the signs." },
      { question: "What time is Family Squares in Charlotte?", answer: "Monday at 10:00 PM Eastern (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/georgia/atlanta", "/tennessee/nashville", "/district-of-columbia/washington-dc"],
  },
  {
    path: "/missouri/st-louis",
    seoTitle: "Addiction Intervention & Family Help in St. Louis, Missouri",
    metaDescription: "St. Louis families on both sides of the river: free Monday Family Squares on Zoom, private coaching, and addiction intervention planning by phone or video.",
    kind: "city", country: "US", hub: "us-cities",
    name: "St. Louis", region: "Missouri", regionAbbr: "MO",
    h1: "Addiction intervention and family support in St. Louis, Missouri",
    intro: "The St. Louis area spans two states, and families on the Missouri and Illinois sides of the river can face different insurance rules and programs. When a loved one's addiction gets serious, Sober Helpline helps St. Louis families sort the options and build a plan.",
    meetingTime: "9:00 PM Central (7:00 PM Pacific)",
    localContext: [
      "Medicaid and insurance networks differ between Missouri and Illinois. Verify coverage before choosing a program across the river.",
      "Fentanyl is a serious risk in the region. Keep naloxone at home.",
      "Families often discover the problem after a legal issue. Our legal issues guide helps families respond without rescuing.",
    ],
    resources: [...usBase],
    faq: [
      { question: "We live in Illinois but the program is in Missouri. Does that matter?", answer: "It can. Check your insurance network and benefits before you commit. Our guide to verifying insurance benefits walks through the questions." },
      { question: "What time is Family Squares in St. Louis?", answer: "Monday at 9:00 PM Central (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/missouri/kansas-city", "/illinois/chicago", "/tennessee/nashville"],
  },
  {
    path: "/missouri/kansas-city",
    seoTitle: "Addiction Intervention & Family Help in Kansas City",
    metaDescription: "Kansas City families in Missouri and Kansas: free Monday Family Squares on Zoom, private coaching, and intervention planning for a loved one's addiction.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Kansas City", region: "Missouri", regionAbbr: "MO",
    h1: "Addiction intervention and family support in Kansas City",
    intro: "Kansas City families live in a metro split between Missouri and Kansas, and a lot of families have relatives on both sides. When addiction hits, Sober Helpline gives Kansas City families support every Monday and help building a plan everyone can agree on.",
    meetingTime: "9:00 PM Central (7:00 PM Pacific)",
    localContext: [
      "State lines run through the metro. Programs, insurance networks and Medicaid rules can differ depending on which side you live on.",
      "Meth and fentanyl are both common concerns in the region, and they call for different safety plans.",
      "Families spread across the metro often disagree on what to do. Alignment comes first.",
    ],
    resources: [...usBase],
    faq: [
      { question: "Our family is split on what to do. Can you help?", answer: "Yes. Getting the family on the same page is one of the main goals of coaching and the first step in any intervention." },
      { question: "What time is Family Squares in Kansas City?", answer: "Monday at 9:00 PM Central (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/missouri/st-louis", "/minnesota/minneapolis", "/colorado/denver"],
  },
  {
    path: "/ohio/columbus",
    seoTitle: "Addiction Intervention & Family Help in Columbus, Ohio",
    metaDescription: "Columbus families: free Monday Family Squares on Zoom, private coaching, intervention planning, and what families should know about Ohio's Casey's Law.",
    kind: "city", country: "US", hub: "us-cities",
    name: "Columbus", region: "Ohio", regionAbbr: "OH",
    h1: "Addiction intervention and family support in Columbus, Ohio",
    intro: "Ohio has been hit hard by the opioid crisis, and Columbus families know it. Many also have a college student or young adult whose partying has turned into something more. Sober Helpline gives Columbus families weekly support, coaching and intervention planning.",
    meetingTime: "10:00 PM Eastern (7:00 PM Pacific)",
    localContext: [
      "Parents of Ohio State students and young adults often need to support from a distance.",
      "Fentanyl makes every relapse more dangerous. Keep naloxone at home.",
      "Families often hear about Casey's Law first. It is one option, with costs and limits.",
    ],
    legalNote: "Ohio's Casey's Law lets a family member petition the probate court for involuntary treatment of someone with a substance use problem. The person who files generally has to guarantee payment for treatment. Talk to an Ohio attorney or the probate court before relying on it.",
    resources: [...usBase],
    faq: [
      { question: "What is Casey's Law in Ohio?", answer: "It allows a family member to ask the probate court to order involuntary treatment. The petitioner usually must pay for the treatment. Many families try a planned intervention first." },
      { question: "What time is Family Squares in Columbus?", answer: "Monday at 10:00 PM Eastern (7:00 PM Pacific), free on Zoom." },
    ],
    nearby: ["/michigan/detroit", "/pennsylvania/philadelphia", "/illinois/chicago"],
  },
];

export const locationPageByPath = new Map(locationPages.map((page) => [page.path, page]));

export const locationPagesForHub = (hub: LocationHub) => locationPages.filter((page) => page.hub === hub);

export const citiesInRegion = (regionPath: string) =>
  locationPages.filter((page) => page.kind === "city" && page.regionPath === regionPath);

/** Short label for a path on this site, for "nearby" links. */
export const locationLabel = (path: string) => {
  const page = locationPageByPath.get(path);
  if (page) return page.kind === "city" ? `${page.name}, ${page.regionAbbr}` : page.name;
  const fromRegion = path.match(/^\/([a-z-]+)-family-support$/);
  const titleCase = (s: string) => s.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  if (fromRegion) return titleCase(fromRegion[1]);
  const city = path.match(/^\/([a-z-]+)\/([a-z-]+)$/);
  if (city) return titleCase(city[2]);
  return titleCase(path.replace(/^\//, ""));
};
