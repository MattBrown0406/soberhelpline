export const SITE_URL = 'https://soberhelpline.com';

// Universal-link namespace: https://soberhelpline.com/app and /app/* open the
// Sober Helpline iOS app (public/.well-known/apple-app-site-association). The
// website's /app pages are only a noindex fallback (app not installed, or a
// desktop browser), so they are never in the sitemap and never prerendered.
export const isAppLinkRoute = (route) => route === '/app' || route.startsWith('/app/');

// Alternate public URLs that intentionally resolve to one primary search URL.
// These routes remain usable for bookmarks and campaigns, but only the primary
// URL belongs in the sitemap.
export const canonicalRouteAliases = new Map([
  ['/addiction-family-coaching', '/family-coaching'],
  ['/monday-zoom-registration', '/family-squares'],
  ['/monday-zoom', '/family-squares'],
  ['/monday-night-zoom', '/family-squares'],
  ['/blog/understanding-addiction-confusion-families', '/blog/understanding-addiction-in-families'],
]);

export const prerenderPages = [
  {
    route: '/referralfit',
    title: 'ReferralFit | Referral & Case Management',
    description: 'Organize referrals, family cases, placement matches, and follow-ups with ReferralFit. Professional tools for intervention and treatment coordination.',
    noscriptHtml: '<main><h1>ReferralFit: Keep every next step in view.</h1><p>Professional referral and case management for iPhone and iPad. Organize daily follow-ups, compare placement matches, keep family case files together, and track referral activity. Business analytics and team invitations require Pro.</p><p>Client fit comes first. Verify availability, benefits, and clinical suitability with each provider.</p><p><a href="/referralfit-support">ReferralFit support</a> · <a href="mailto:support@soberhelpline.com?subject=ReferralFit%20Information">Contact us about ReferralFit</a></p></main>',
  },
  {
    route: '/referralfit-support',
    title: 'ReferralFit Support | Sober Helpline',
    description: 'Get help with ReferralFit sign-in, workspaces, referrals, case files, billing, and technical issues. Contact support by email or phone.',
    noscriptHtml: '<main><h1>ReferralFit Support</h1><p>Get help with your ReferralFit account, workspace, cases, referrals, billing, and technical issues.</p><p>Email <a href="mailto:support@soberhelpline.com?subject=ReferralFit%20Support">support@soberhelpline.com</a> or call <a href="tel:+14582988008">(458) 298-8008</a>.</p><p>Include your account email, workspace name, device model, app version, and a description of the issue. Do not send passwords, verification codes, or private client records. Redact sensitive information from screenshots.</p><p>For account deletion or privacy requests, email from your account address and mention ReferralFit.</p><p><a href="/referralfit">Learn about ReferralFit</a></p></main>',
  },
  {
    route: '/',
    title: 'Addiction Help for Families & Interventions | Sober Helpline',
    description: 'Help for families when someone they love has an addiction: a free Monday meeting, private coaching, and intervention planning with a certified interventionist.',
    noscriptHtml: '<main><h1>Family Addiction Support and Education</h1><p>Sober Helpline offers family support, coaching, Family Squares meetings, and practical next steps for families facing addiction.</p><p><a href="https://soberhelpline.com/family-squares">Join Family Squares</a> · <a href="https://soberhelpline.com/family-membership">Explore family membership</a> · <a href="https://soberhelpline.com/book-consultation">Book a consultation</a></p></main>'
  },
  {
    route: '/family-squares',
    title: 'Family Squares Free Monday Support Meeting | Sober Helpline',
    description: 'Register for Family Squares, Sober Helpline\'s free Monday meeting for families affected by addiction. Get support, education, and practical next steps in a confidential setting.',
    noscriptHtml: '<main><h1>Register for Family Squares</h1><p>Join Sober Helpline\'s free Family Squares meeting for families navigating addiction, recovery, boundaries, and treatment decisions.</p><p><a href="https://soberhelpline.com/book-consultation">Need private guidance instead?</a></p></main>'
  },
  {
    route: '/from-no-more-enabling',
    title: 'Coming From No More Enabling? | Sober Helpline',
    description: 'A guided next step for No More Enabling readers: free Family Squares support, private family coaching, intervention readiness, and ethical treatment guidance.',
    noscriptHtml: '<main><h1>Coming From No More Enabling?</h1><p>Choose the right next step after reading No More Enabling: free Family Squares support, private family coaching, intervention readiness, or treatment direction.</p><p><a href="https://soberhelpline.com/family-squares">Join Family Squares</a> · <a href="https://soberhelpline.com/family-consultation">Private family consult</a> · <a href="https://soberhelpline.com/intervention-help">Intervention readiness</a></p></main>'
  },
  {
    route: '/family-squares-next-step',
    title: 'After Family Squares: Choose the Right Next Step | Sober Helpline',
    description: 'Choose the right next step after Family Squares: continued free support, family membership, private coaching, or intervention readiness.',
    noscriptHtml: '<main><h1>After Family Squares</h1><p>Choose the support level that matches the pressure: continue with free Family Squares, join family membership, book private coaching, or review intervention readiness.</p><p><a href="https://soberhelpline.com/book-consultation?plan=emergency">Book private coaching</a> · <a href="https://soberhelpline.com/family-readiness-intensive">Review readiness intensive</a></p></main>'
  },
  {
    route: '/family-addiction-consult',
    title: 'Family Addiction Consult | Sober Helpline',
    description: 'A private family addiction consult for parents, spouses, and loved ones who need help choosing the next right step.',
    noscriptHtml: '<main><h1>Family Addiction Consult</h1><p>Private next-step guidance for families dealing with addiction, relapse, boundaries, treatment questions, or intervention uncertainty.</p><p><a href="https://soberhelpline.com/book-consultation">Book a consultation</a> · <a href="https://soberhelpline.com/family-squares">Join Family Squares</a></p></main>'
  },
  {
    route: '/intervention-readiness-consult',
    title: 'Intervention Readiness Consult | Sober Helpline',
    description: 'A private consult for families deciding whether treatment refusal, relapse, or escalating risk may require professional intervention planning.',
    noscriptHtml: '<main><h1>Intervention Readiness Consult</h1><p>Private guidance for families deciding whether treatment refusal, relapse, safety concerns, or escalating consequences require a professional intervention plan.</p><p><a href="https://soberhelpline.com/book-consultation?plan=family-readiness-intensive">Book readiness planning</a> · <a href="https://soberhelpline.com/intervention-help">Review warning signs</a></p></main>'
  },
  {
    route: '/addiction-family-coaching',
    canonicalPath: '/family-coaching',
    title: 'Addiction Family Coaching | Sober Helpline',
    description: 'Private addiction family coaching for boundaries, relapse, communication, treatment decisions, and family alignment.',
    noscriptHtml: '<main><h1>Addiction Family Coaching</h1><p>Coaching for families who need help with boundaries, relapse response, treatment decisions, communication, and follow-through.</p><p><a href="https://soberhelpline.com/family-consultation">See coaching options</a> · <a href="https://soberhelpline.com/family-squares">Join free Monday support</a></p></main>'
  },
  {
    route: '/partner-with-sober-helpline',
    title: 'Partner With Sober Helpline | Audience & Family Support',
    description: 'A quiet partner overview for ethical providers, sponsors, and recovery-aligned brands interested in Sober Helpline family addiction support.',
    noscriptHtml: '<main><h1>Partner With Sober Helpline</h1><p>Sober Helpline reaches families looking for addiction support, treatment direction, intervention readiness, and practical next steps.</p><p><a href="https://soberhelpline.com/for-providers">Provider information</a></p></main>'
  },
  {
    route: '/monday-zoom-registration',
    canonicalPath: '/family-squares',
    title: 'Family Squares | Sober Helpline',
    description: 'Register for Sober Helpline\'s free Family Squares meeting for families affected by addiction. Get support, education, and practical next steps in a confidential setting.',
    noscriptHtml: '<main><h1>Register for Family Squares</h1><p>Join Sober Helpline\'s free Family Squares meeting for families navigating addiction, recovery, boundaries, and treatment decisions.</p><p><a href="https://soberhelpline.com/book-consultation">Need private guidance instead?</a></p></main>'
  },
  {
    route: '/family-membership',
    title: 'Family Membership for Addiction Support | Sober Helpline',
    description: 'Get structured family addiction support with education, coaching guidance, and practical tools through Sober Helpline\'s family membership.',
    noscriptHtml: '<main><h1>Family Membership for Addiction Support</h1><p>Get ongoing support, education, and guidance for families trying to respond to addiction with more clarity and less chaos.</p><p><a href="https://soberhelpline.com/book-consultation">Book a consultation</a> or <a href="https://soberhelpline.com/family-support">view free family support resources</a>.</p></main>'
  },
  {
    route: '/family-support',
    title: 'Family Support for Addiction | Sober Helpline',
    description: 'Free family addiction support resources, education, and next-step guidance for families dealing with a loved one\'s substance use.',
    noscriptHtml: '<main><h1>Family Support for Addiction</h1><p>Free support, education, and guidance for families dealing with a loved one\'s substance use, denial, relapse, or treatment resistance.</p><p><a href="https://soberhelpline.com/family-squares">Join Family Squares</a> · <a href="https://soberhelpline.com/family-coaching">Explore family coaching</a></p></main>'
  },
  {
    route: '/support',
    title: 'Sober Helpline App Support | Sober Helpline',
    description: 'Support for the Sober Helpline mobile app, account access, subscriptions, billing questions, technical issues, and family support resources.',
    noscriptHtml: '<main><h1>Sober Helpline App Support</h1><p>Get help with the Sober Helpline mobile app, account access, subscriptions, billing, technical issues, and support resources.</p><p>Email <a href="mailto:support@soberhelpline.com">support@soberhelpline.com</a> or call <a href="tel:4582988008">458-298-8008</a>.</p><p>Sober Helpline is not emergency care. If someone is in immediate danger, call 911. For mental health crisis support in the United States, call or text 988.</p></main>'
  },
  {
    route: '/sober-helpline-app',
    title: 'Sober Helpline App for iPhone and iPad | Sober Helpline',
    description: 'The free Sober Helpline app saves your seat at Family Squares every Monday, reminds you before the meeting, and gives families scripts and safety tools.',
    noscriptHtml: '<main><h1>The Sober Helpline app</h1><p>Free for iPhone and iPad. Save your seat at Family Squares once and it is held every Monday. You get a reminder before the meeting and join Zoom in one tap.</p><p>Free in the app: Family Squares, the crisis guide and safety tools, boundaries, a daily check-in and tracker, the script library, a treatment finder and planning tools.</p><p><a href="https://apps.apple.com/us/app/sober-helpline/id6780034996">Download the Sober Helpline app on the App Store</a> · <a href="https://soberhelpline.com/family-squares">Family Squares on the website</a> · <a href="https://soberhelpline.com/support">App support</a></p><p>The app is not an emergency service. If someone is in immediate danger, call 911.</p></main>'
  },
  {
    route: '/sober-helpline-app/tour',
    title: 'See the Sober Helpline App in Action | Sober Helpline',
    description: 'A short tour of real screens from the free Sober Helpline app for iPhone and iPad: Family Squares, the daily check-in, conversation scripts and tools.',
    noscriptHtml: '<main><h1>See the Sober Helpline app in action</h1><p>A short tour of real screens from the free Sober Helpline app for iPhone and iPad: saving your spot for Family Squares, the daily check-in, scripts for hard conversations, and tools to plan next steps.</p><p><a href="https://apps.apple.com/us/app/sober-helpline/id6780034996">Download the Sober Helpline app on the App Store</a> · <a href="https://soberhelpline.com/sober-helpline-app">Everything the app does</a></p><p>The app is not an emergency service. If someone is in immediate danger, call 911.</p></main>'
  },
  {
    route: '/privacy',
    title: 'Privacy Policy | Sober Helpline',
    description: 'Privacy policy for Sober Helpline and the Sober Helpline mobile app, including data collection, use, sharing, retention, account deletion, and contact information.',
    noscriptHtml: '<main><h1>Sober Helpline Privacy Policy</h1><p>This policy explains how Sober Helpline and the Sober Helpline mobile app collect, use, share, protect, retain, and delete information.</p><p>For privacy requests, data access, correction, or account deletion, email <a href="mailto:support@soberhelpline.com">support@soberhelpline.com</a>.</p><p>Sober Helpline does not sell personal information and is not emergency medical, psychiatric, legal, or crisis response care.</p></main>'
  },
  {
    route: '/delete-account',
    title: 'Delete Your Sober Helpline Account | Sober Helpline',
    description: 'Delete your Sober Helpline mobile app account and associated data, or initiate an account-deletion request without access to the app.',
    noscriptHtml: '<main><h1>Delete Your Sober Helpline Account</h1><p>Delete your account in the Sober Helpline app under Settings, or initiate a deletion request by emailing <a href="mailto:support@soberhelpline.com?subject=Account%20Deletion%20Request">support@soberhelpline.com</a> from the address connected to your account.</p><p>Account-linked app data is deleted or de-identified unless limited retention is required for legal, transaction, fraud-prevention, or security purposes. Cancel any active Apple App Store subscription separately.</p></main>'
  },
  {
    route: '/app-terms',
    title: 'Sober Helpline App Terms of Use | Sober Helpline',
    description: 'Terms governing use of the Sober Helpline mobile app, subscriptions, family-support tools, accounts, acceptable use, and safety limitations.',
    noscriptHtml: '<main><h1>Sober Helpline App Terms of Use</h1><p>These Terms govern use of the Sober Helpline mobile app, accounts, subscriptions, educational tools, family-support features, and related services.</p><p>Sober Helpline is not emergency, medical, psychiatric, detox, or legal care. Digital subscriptions are billed and managed by the Apple App Store.</p><p>Questions: <a href="mailto:support@soberhelpline.com">support@soberhelpline.com</a>.</p></main>'
  },
  {
    route: '/start-here',
    title: 'Start Here for Family Addiction Help | Sober Helpline',
    description: 'Not sure where to begin? Choose between free Monday support, private family coaching, or intervention readiness help.',
    noscriptHtml: '<main><h1>Start Here for Family Addiction Help</h1><p>Choose the right next step for your family: free Monday support, private coaching, or intervention readiness help.</p><p><a href="https://soberhelpline.com/family-squares">Join Family Squares</a> · <a href="https://soberhelpline.com/book-consultation">Book coaching</a> · <a href="https://soberhelpline.com/intervention-help">Intervention help</a></p></main>'
  },
  {
    route: '/about',
    title: 'About Sober Helpline | Free Family Support',
    description: 'Sober Helpline is free family support, education, and a live Monday Family Squares meeting. Matt Brown, a certified interventionist, is the person behind it.',
    noscriptHtml: '<main><h1>About Sober Helpline</h1><p>Free family support, education, and live Monday Family Squares. Sober Helpline is not a treatment center and does not sell placements.</p><p><a href="tel:+14582988008">Call (458) 298-8008</a> · <a href="https://wa.me/15038362136">WhatsApp +1 503-836-2136</a> · <a href="https://soberhelpline.com/family-squares">Family Squares Monday 7:00 PM Pacific</a></p></main>'
  },
  {
    route: '/contact',
    title: 'Contact Sober Helpline | Call, WhatsApp, Family Squares',
    description: 'Reach Sober Helpline by phone at (458) 298-8008 or WhatsApp +1 503-836-2136. Join Family Squares Monday at 7:00 PM Pacific.',
    noscriptHtml: '<main><h1>Contact Sober Helpline</h1><p>Call (458) 298-8008 or WhatsApp +1 503-836-2136. If it can wait, join Family Squares Monday at 7:00 PM Pacific.</p><p>Sober Helpline is family support, not emergency medical care. If someone is in immediate danger, call 911. For a mental-health crisis, call or text 988.</p></main>'
  },
  {
    route: '/what-to-do-tonight',
    title: 'What to Do Tonight | Sober Helpline',
    description: 'A free tonight plan for families: safety first, what to say and not say, practical steps for money, keys, and kids, then Family Squares or a phone call.',
    noscriptHtml: '<main><h1>What to Do Tonight</h1><p>Keep people safe, stop the argument, and hold one or two practical lines until morning. Sober Helpline is family support, not emergency medical care.</p><p>If someone is in immediate danger, call 911. If you are in a mental-health crisis, call or text 988. <a href="https://soberhelpline.com/family-squares">Join Family Squares Monday at 7:00 PM Pacific</a>.</p></main>'
  },
  {
    route: '/two-households',
    title: 'Two Households | Sober Helpline',
    description: 'Free tonight guidance for divorced, separated, or never-married parents when the other house is about to pay, house, or hand over the keys.',
    noscriptHtml: '<main><h1>Two homes. Same night. Different rules.</h1><p>If the other parent is about to pay, house, or hand over the keys, you do not need to win the argument tonight. You need one line the two of you can both say — or a plan for the house you actually control.</p><p>Two houses. One disease. Money, housing, and contact have to be the same line in both kitchens. Kids are not messengers and not the reason to cave.</p><p>If someone is in immediate danger, call 911. If you are in a suicidal crisis, call or text 988. Family line: <a href="tel:+14582988008">(458) 298-8008</a>. <a href="https://soberhelpline.com/what-to-do-tonight">What to do tonight</a> · <a href="https://soberhelpline.com/family-squares">Join Family Squares Monday at 7:00 PM Pacific</a>.</p></main>'
  },
  {
    route: '/enabling-self-assessment',
    title: 'Enabling Self-Assessment | Sober Helpline',
    description: 'A free enabling self-assessment for families. Name the pattern, see your result immediately, and get free next steps — no email required.',
    noscriptHtml: '<main><h1>Enabling Self-Assessment</h1><p>A free family enabling self-assessment with an immediate result and no email gate.</p><p><a href="https://soberhelpline.com/what-to-do-tonight">What to do tonight</a> · <a href="https://soberhelpline.com/family-squares">Family Squares</a></p></main>'
  },
  {
    route: '/family-situation-assessment',
    title: 'Free Family Situation Assessment | Sober Helpline',
    description: 'Answer 6 questions and get an immediate result that names the pattern. No email gate. Next steps are tonight, Family Squares, or a call.',
    noscriptHtml: '<main><h1>Family Situation Assessment</h1><p>A short free assessment that names enabling patterns and points to tonight, Family Squares, or a call. No email required.</p></main>'
  },
  {
    route: '/family-addiction-answers',
    title: 'Family Addiction Answers | Sober Helpline',
    description: 'Clear family addiction answers that route loved ones to free Family Squares support, private coaching, or intervention readiness help.',
    noscriptHtml: '<main><h1>Family Addiction Answers</h1><p>Sober Helpline routes families to free Family Squares support, private coaching when they cannot wait, and intervention readiness when risk is escalating.</p><p><a href="https://soberhelpline.com/family-squares">Join Family Squares</a> · <a href="https://soberhelpline.com/book-consultation">Book coaching</a> · <a href="https://soberhelpline.com/intervention-help">Check intervention readiness</a></p></main>'
  },
  {
    route: '/family-coaching',
    title: 'Family Coaching for Addiction | Sober Helpline',
    description: 'Private family coaching for addiction-related crisis, boundaries, communication, treatment decisions, and next-step planning.',
    noscriptHtml: '<main><h1>Family Coaching for Addiction</h1><p>Private support for families who need clarity around boundaries, treatment planning, communication, and what to do next.</p><p><a href="https://soberhelpline.com/book-consultation">Book a paid private coaching session</a> or <a href="https://soberhelpline.com/family-squares">join the free Monday Family Squares meeting</a>.</p><p>Family support resources: <a href="https://soberhelpline.com/oregon-family-support">Oregon family support</a> · <a href="https://soberhelpline.com/washington-family-support">Washington family support</a>.</p></main>'
  },
  {
    route: '/family-consultation',
    title: 'Family Consultation for Addiction Support | Sober Helpline',
    description: 'Talk with Sober Helpline about your family\'s situation, treatment questions, and the next right step when addiction has thrown life off balance.',
    noscriptHtml: '<main><h1>Crisis Coaching Session</h1><p>A private 60-minute session with Matt Brown, a professional interventionist.</p><p>Private coaching is a paid service; review current rates and availability before booking. For a free group option, see the <a href="https://soberhelpline.com/family-squares">Monday Family Squares meeting</a>.</p><p><a href="https://soberhelpline.com/book-consultation">Book your consultation</a></p></main>'
  },
  {
    route: '/family-readiness-intensive',
    title: 'Family Readiness Intensive for Intervention Planning | Sober Helpline',
    description: 'A focused intervention readiness strategy session for families who need clarity before moving into a professional intervention with Freedom Interventions.',
    noscriptHtml: '<main><h1>Family Readiness Intensive</h1><p>Get professional clarity before deciding whether your family needs a full intervention, coached family action, or another treatment next step.</p><p><a href="https://soberhelpline.com/book-consultation?plan=family-readiness-intensive">Book the intensive</a> · <a href="https://freedominterventions.com">Freedom Interventions</a></p></main>'
  },
  {
    route: '/intervention-help',
    title: 'Intervention Help for Families | Sober Helpline',
    description: 'Not sure if your family needs a professional intervention? Learn the warning signs, next steps, and how Sober Helpline connects families with Freedom Interventions.',
    noscriptHtml: '<main><h1>Intervention Help for Families</h1><p>Learn when addiction has become intervention-level and choose between readiness planning, free family support, or direct help through Freedom Interventions.</p><p><a href="https://soberhelpline.com/book-consultation?plan=family-readiness-intensive">Book readiness planning</a> · <a href="https://freedominterventions.com">Freedom Interventions</a></p></main>'
  },
  {
    route: '/interventionists',
    title: 'Find a Professional Interventionist | Sober Helpline',
    description: 'Connect with vetted addiction interventionists and learn when professional intervention support may be the right step for your family.',
    noscriptHtml: '<main><h1>Find a Professional Interventionist</h1><p>Learn when a professional intervention may be appropriate and how to choose ethical help for your family.</p><p><a href="https://soberhelpline.com/family-readiness-intensive">Assess intervention readiness</a></p></main>'
  },
  {
    route: "/oregon-family-support",
    title: "Family Support for Addiction in Oregon | Sober Helpline",
    description: "Remote family support for Oregon: free Monday Family Squares, paid education membership, private coaching, and state resource links. No local office.",
    jsonLd: {"@context": "https://schema.org", "@type": "Service", "name": "Remote family support for Oregon", "serviceType": "Family education and coaching", "description": "Remote family education and coaching available to families in Oregon.", "url": "https://soberhelpline.com/oregon-family-support", "provider": {"@type": "Organization", "name": "Sober Helpline", "url": "https://soberhelpline.com"}, "areaServed": {"@type": "State", "name": "Oregon"}},
    noscriptHtml: "<main><h1>Family Support for Addiction in Oregon: Resources, Help & Hope</h1><p>Families in Oregon can connect with Sober Helpline by phone or online for education and coaching. Start with the free Monday Family Squares meeting, compare paid support options, or use the state resource links below. This page describes remote support, not a local office.</p><p><a href=\"https://soberhelpline.com/monday-zoom-registration\">Free Monday Family Squares</a> · <a href=\"https://soberhelpline.com/family-membership\">Paid family education membership</a> · <a href=\"https://soberhelpline.com/family-coaching\">Private family coaching</a></p></main>"
  },
  {
    route: "/california-family-support",
    title: "Family Support for Addiction in California | Sober Helpline",
    description: "Remote family support for California: free Monday Family Squares, paid education membership, private coaching, and state resource links. No local office.",
    jsonLd: {"@context": "https://schema.org", "@type": "Service", "name": "Remote family support for California", "serviceType": "Family education and coaching", "description": "Remote family education and coaching available to families in California.", "url": "https://soberhelpline.com/california-family-support", "provider": {"@type": "Organization", "name": "Sober Helpline", "url": "https://soberhelpline.com"}, "areaServed": {"@type": "State", "name": "California"}},
    noscriptHtml: "<main><h1>Family Support for Addiction in California: Resources, Help & Hope</h1><p>Families in California can connect with Sober Helpline by phone or online for education and coaching. Start with the free Monday Family Squares meeting, compare paid support options, or use the state resource links below. This page describes remote support, not a local office.</p><p><a href=\"https://soberhelpline.com/monday-zoom-registration\">Free Monday Family Squares</a> · <a href=\"https://soberhelpline.com/family-membership\">Paid family education membership</a> · <a href=\"https://soberhelpline.com/family-coaching\">Private family coaching</a></p></main>"
  },
  {
    route: "/washington-family-support",
    title: "Washington Family Addiction Support | Sober Helpline",
    description: "Remote family support for Washington: free Monday Family Squares, paid education membership, private coaching, and state resource links. No local office.",
    jsonLd: {"@context": "https://schema.org", "@type": "Service", "name": "Remote family support for Washington", "serviceType": "Family education and coaching", "description": "Remote family education and coaching available to families in Washington.", "url": "https://soberhelpline.com/washington-family-support", "provider": {"@type": "Organization", "name": "Sober Helpline", "url": "https://soberhelpline.com"}, "areaServed": {"@type": "State", "name": "Washington"}},
    noscriptHtml: "<main><h1>Family Support for Addiction in Washington State: Resources, Help & Hope</h1><p>Families in Washington can connect with Sober Helpline by phone or online for education and coaching. Start with the free Monday Family Squares meeting, compare paid support options, or use the state resource links below. This page describes remote support, not a local office.</p><p><a href=\"https://soberhelpline.com/monday-zoom-registration\">Free Monday Family Squares</a> · <a href=\"https://soberhelpline.com/family-membership\">Paid family education membership</a> · <a href=\"https://soberhelpline.com/family-coaching\">Private family coaching</a></p></main>"
  },
  {
    route: '/texas-family-support',
    title: 'Family Support for Addiction in Texas | Sober Helpline',
    description: 'Texas families can find addiction family support, coaching, Family Squares meetings, treatment guidance, and intervention readiness help.',
    noscriptHtml: '<main><h1>Family Support for Addiction in Texas</h1><p>Practical support for Texas families facing addiction, crisis decisions, enabling patterns, treatment planning, and intervention questions.</p><p><a href="https://soberhelpline.com/monday-zoom-registration">Join Family Squares</a> · <a href="https://soberhelpline.com/book-consultation">Book family coaching</a> · <a href="https://soberhelpline.com/intervention-help">Intervention help</a></p></main>'
  },
  {
    route: "/arizona-family-support",
    title: "Family Support for Addiction in Arizona | Sober Helpline",
    description: "Remote family support for Arizona: free Monday Family Squares, paid education membership, private coaching, and state resource links. No local office.",
    jsonLd: {"@context": "https://schema.org", "@type": "Service", "name": "Remote family support for Arizona", "serviceType": "Family education and coaching", "description": "Remote family education and coaching available to families in Arizona.", "url": "https://soberhelpline.com/arizona-family-support", "provider": {"@type": "Organization", "name": "Sober Helpline", "url": "https://soberhelpline.com"}, "areaServed": {"@type": "State", "name": "Arizona"}},
    noscriptHtml: "<main><h1>Family Support for Addiction in Arizona: Resources, Help & Hope</h1><p>Families in Arizona can connect with Sober Helpline by phone or online for education and coaching. Start with the free Monday Family Squares meeting, compare paid support options, or use the state resource links below. This page describes remote support, not a local office.</p><p><a href=\"https://soberhelpline.com/monday-zoom-registration\">Free Monday Family Squares</a> · <a href=\"https://soberhelpline.com/family-membership\">Paid family education membership</a> · <a href=\"https://soberhelpline.com/family-coaching\">Private family coaching</a></p></main>"
  },
  {
    route: '/colorado-family-support',
    title: 'Family Support for Addiction in Colorado | Sober Helpline',
    description: 'Colorado families can find addiction family resources, Monday support Zoom, private coaching, and professional intervention guidance.',
    noscriptHtml: '<main><h1>Family Support for Addiction in Colorado</h1><p>Resources for Colorado families navigating addiction, boundaries, relapse, treatment questions, and possible intervention needs.</p><p><a href="https://soberhelpline.com/monday-zoom-registration">Join Family Squares</a> · <a href="https://soberhelpline.com/book-consultation">Book family coaching</a> · <a href="https://soberhelpline.com/intervention-help">Intervention help</a></p></main>'
  },
  {
    route: "/idaho-family-support",
    title: "Family Support for Addiction in Idaho | Sober Helpline",
    description: "Remote family support for Idaho: free Monday Family Squares, paid education membership, private coaching, and state resource links. No local office.",
    jsonLd: {"@context": "https://schema.org", "@type": "Service", "name": "Remote family support for Idaho", "serviceType": "Family education and coaching", "description": "Remote family education and coaching available to families in Idaho.", "url": "https://soberhelpline.com/idaho-family-support", "provider": {"@type": "Organization", "name": "Sober Helpline", "url": "https://soberhelpline.com"}, "areaServed": {"@type": "State", "name": "Idaho"}},
    noscriptHtml: "<main><h1>Family Support for Addiction in Idaho</h1><p>Families in Idaho can connect with Sober Helpline by phone or online for education and coaching. Start with the free Monday Family Squares meeting, compare paid support options, or use the state resource links below. This page describes remote support, not a local office.</p><p><a href=\"https://soberhelpline.com/monday-zoom-registration\">Free Monday Family Squares</a> · <a href=\"https://soberhelpline.com/family-membership\">Paid family education membership</a> · <a href=\"https://soberhelpline.com/family-coaching\">Private family coaching</a></p></main>"
  },
  {
    route: "/nevada-family-support",
    title: "Family Support for Addiction in Nevada | Sober Helpline",
    description: "Remote family support for Nevada: free Monday Family Squares, paid education membership, private coaching, and state resource links. No local office.",
    jsonLd: {"@context": "https://schema.org", "@type": "Service", "name": "Remote family support for Nevada", "serviceType": "Family education and coaching", "description": "Remote family education and coaching available to families in Nevada.", "url": "https://soberhelpline.com/nevada-family-support", "provider": {"@type": "Organization", "name": "Sober Helpline", "url": "https://soberhelpline.com"}, "areaServed": {"@type": "State", "name": "Nevada"}},
    noscriptHtml: "<main><h1>Family Support for Addiction in Nevada</h1><p>Families in Nevada can connect with Sober Helpline by phone or online for education and coaching. Start with the free Monday Family Squares meeting, compare paid support options, or use the state resource links below. This page describes remote support, not a local office.</p><p><a href=\"https://soberhelpline.com/monday-zoom-registration\">Free Monday Family Squares</a> · <a href=\"https://soberhelpline.com/family-membership\">Paid family education membership</a> · <a href=\"https://soberhelpline.com/family-coaching\">Private family coaching</a></p></main>"
  },
  {
    route: "/utah-family-support",
    title: "Family Support for Addiction in Utah | Sober Helpline",
    description: "Remote family support for Utah: free Monday Family Squares, paid education membership, private coaching, and state resource links. No local office.",
    jsonLd: {"@context": "https://schema.org", "@type": "Service", "name": "Remote family support for Utah", "serviceType": "Family education and coaching", "description": "Remote family education and coaching available to families in Utah.", "url": "https://soberhelpline.com/utah-family-support", "provider": {"@type": "Organization", "name": "Sober Helpline", "url": "https://soberhelpline.com"}, "areaServed": {"@type": "State", "name": "Utah"}},
    noscriptHtml: "<main><h1>Family Support for Addiction in Utah: Resources, Help & Hope</h1><p>Families in Utah can connect with Sober Helpline by phone or online for education and coaching. Start with the free Monday Family Squares meeting, compare paid support options, or use the state resource links below. This page describes remote support, not a local office.</p><p><a href=\"https://soberhelpline.com/monday-zoom-registration\">Free Monday Family Squares</a> · <a href=\"https://soberhelpline.com/family-membership\">Paid family education membership</a> · <a href=\"https://soberhelpline.com/family-coaching\">Private family coaching</a></p></main>"
  },
  {
    route: '/new-mexico-family-support',
    title: 'Family Support for Addiction in New Mexico | Sober Helpline',
    description: 'New Mexico families can access addiction family support, Family Squares meetings, coaching, and intervention readiness planning.',
    noscriptHtml: '<main><h1>Family Support for Addiction in New Mexico</h1><p>Support for New Mexico families navigating addiction, overdose risk, treatment refusal, boundaries, and intervention planning.</p><p><a href="https://soberhelpline.com/monday-zoom-registration">Join Family Squares</a> · <a href="https://soberhelpline.com/book-consultation">Book family coaching</a> · <a href="https://soberhelpline.com/intervention-help">Intervention help</a></p></main>'
  },
  {
    route: '/book-consultation',
    title: 'Book an Addiction Family Consultation | Sober Helpline',
    description: 'Book a consultation with Sober Helpline for addiction-related family guidance, treatment direction, and practical next steps.',
    noscriptHtml: '<main><h1>Book an Addiction Family Consultation</h1><p>Schedule a consultation for guidance on addiction, treatment options, family strategy, and immediate next steps.</p><p>If the booking widget does not load, call Sober Helpline directly for help.</p></main>'
  },
];

export const sitemapPriority = new Map([
  ['/', '1.0'],
  ['/family-squares', '0.98'],
  ['/from-no-more-enabling', '0.95'],
  ['/family-squares-next-step', '0.9'],
  ['/family-addiction-consult', '0.9'],
  ['/intervention-readiness-consult', '0.9'],
  ['/addiction-family-coaching', '0.9'],
  ['/partner-with-sober-helpline', '0.75'],
  ['/monday-zoom-registration', '0.95'],
  ['/family-membership', '0.95'],
  ['/family-support', '0.9'],
  ['/support', '0.5'],
  ['/sober-helpline-app', '0.7'],
  ['/sober-helpline-app/tour', '0.6'],
  ['/privacy', '0.5'],
  ['/start-here', '0.95'],
  ['/about', '0.7'],
  ['/contact', '0.7'],
  ['/what-to-do-tonight', '0.9'],
  ['/two-households', '0.9'],
  ['/enabling-self-assessment', '0.85'],
  ['/family-situation-assessment', '0.85'],
  ['/family-addiction-answers', '0.92'],
  ['/family-coaching', '0.9'],
  ['/family-consultation', '0.85'],
  ['/family-readiness-intensive', '0.85'],
  ['/intervention-help', '0.9'],
  ['/addiction-intervention-western-us', '0.9'],
  ['/addiction-intervention-western-canada', '0.9'],
  ['/addiction-intervention-by-city', '0.85'],
  ['/family-addiction-education', '0.9'],
  ['/help-for-families-of-alcoholics', '0.9'],
  ['/interventionists', '0.8'],
  ['/oregon-family-support', '0.85'],
  ['/california-family-support', '0.85'],
  ['/washington-family-support', '0.85'],
  ['/texas-family-support', '0.85'],
  ['/arizona-family-support', '0.8'],
  ['/colorado-family-support', '0.8'],
  ['/idaho-family-support', '0.8'],
  ['/nevada-family-support', '0.8'],
  ['/utah-family-support', '0.8'],
  ['/new-mexico-family-support', '0.8'],
  ['/book-consultation', '0.85'],
  ['/family-education', '0.85'],
  ['/roadmap', '0.9'],
  ['/blog', '0.9'],
]);

export const sitemapChangefreq = new Map([
  ['/', 'weekly'],
  ['/blog', 'daily'],
  ['/family-squares', 'weekly'],
  ['/from-no-more-enabling', 'weekly'],
  ['/family-squares-next-step', 'weekly'],
  ['/family-addiction-consult', 'weekly'],
  ['/intervention-readiness-consult', 'weekly'],
  ['/addiction-family-coaching', 'weekly'],
  ['/partner-with-sober-helpline', 'monthly'],
  ['/monday-zoom-registration', 'weekly'],
  ['/family-membership', 'weekly'],
  ['/family-support', 'weekly'],
  ['/support', 'monthly'],
  ['/sober-helpline-app', 'monthly'],
  ['/sober-helpline-app/tour', 'monthly'],
  ['/privacy', 'monthly'],
  ['/start-here', 'weekly'],
  ['/about', 'monthly'],
  ['/contact', 'monthly'],
  ['/what-to-do-tonight', 'weekly'],
  ['/two-households', 'weekly'],
  ['/enabling-self-assessment', 'weekly'],
  ['/family-situation-assessment', 'weekly'],
  ['/family-addiction-answers', 'weekly'],
  ['/family-coaching', 'weekly'],
  ['/family-consultation', 'weekly'],
  ['/family-readiness-intensive', 'weekly'],
  ['/intervention-help', 'weekly'],
  ['/addiction-intervention-western-us', 'weekly'],
  ['/interventionists', 'weekly'],
  ['/oregon-family-support', 'weekly'],
  ['/california-family-support', 'weekly'],
  ['/washington-family-support', 'weekly'],
  ['/texas-family-support', 'weekly'],
  ['/arizona-family-support', 'weekly'],
  ['/colorado-family-support', 'weekly'],
  ['/idaho-family-support', 'weekly'],
  ['/nevada-family-support', 'weekly'],
  ['/utah-family-support', 'weekly'],
  ['/new-mexico-family-support', 'weekly'],
  ['/book-consultation', 'weekly'],
]);

export const excludedSitemapRoutes = new Set([
  '/split-house',
  '/divorced-parents',
  '/auth',
  '/admin',
  '/admin/meeting-cancellation',
  '/sso',
  '/addiction-family-coaching',
  '/provider-application',
  '/provider-info',
  '/consultation-provider-dashboard',
  '/join-meeting',
  '/family-squares-kiosk',
  '/coaching-checkout',
  '/coaching-onboarding',
  '/onboarding-quiz',
  '/subscription/success',
  '/subscription/cancel',
  '/member-billing',
  '/membership/billing',
  '/cancel-membership',
  '/cancel',
  '/stop-weekly-registration',
  '/unsubscribe',
  '/family-education',
  '/family-education/tracks',
  '/family-forum',
  '/family-webinars',
  '/survey',

  '/zoom-recordings',
  '/member-home',
  '/workbook',
  '/workbook/earlier',
  '/ai-prompts',
  '/member-learning-paths',
  '/member-qa',
  // Members-only page: signed-out visitors and crawlers see a short sign-in prompt.
  '/communication-guide',
]);
