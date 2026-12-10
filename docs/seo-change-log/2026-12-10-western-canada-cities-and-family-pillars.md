# Western Canada, more cities, and two family pillar pages — December 10, 2026

Goal: rank in the western U.S., Western Canada and large U.S. cities for addiction, alcoholism, intervention, family support and family education searches, in Google and in AI assistants (ChatGPT, Claude, Gemini, Perplexity).

## What the audit found

The audit used the local production build: the live site could not be fetched from the build machine.

- No page served Western Canada, although Matt Brown works with families in the U.S. and Canada.
- No pages for Montana, Wyoming, Alaska or Hawaii, or for large western cities such as San Diego, Fresno, Riverside or Boulder.
- No pages for large U.S. cities outside the West.
- No public page targeted "family education for addiction". /family-education is members-only and noindex.
- No pillar page for families of someone who drinks too much ("how to help an alcoholic").
- The Person and Organization schema had no `@id` and few `sameAs` links. AI assistants use these to connect Matt Brown, Sober Helpline, Freedom Interventions and the podcast as one entity.
- 205 internal links pointed at /monday-zoom-registration. That page is an alias whose canonical is /family-squares, so the links passed signal through a canonicalized URL.
- The article "Brain recovery from addiction" had no author, date, category or read time. The prerender skipped it, so crawlers saw 47 words.
- /communication-guide was in the sitemap. It is members-only and showed crawlers 29 words.

## What changed

- **46 new location pages**, one data file and one component (`src/data/locationPages.ts`, `src/pages/LocationSupportPage.tsx`):
  - Western Canada: British Columbia, Alberta, Saskatchewan and Manitoba, plus Vancouver, Victoria, Surrey, Kelowna, Calgary, Edmonton, Saskatoon, Regina and Winnipeg.
  - New western states: Montana, Wyoming, Alaska and Hawaii, plus Billings, Missoula, Bozeman, Cheyenne, Casper, Anchorage, Fairbanks and Honolulu.
  - New cities in existing western states: San Diego, Fresno, Riverside, Boulder, St. George and Coeur d'Alene.
  - Large U.S. cities: New York City, Chicago, Atlanta, Miami, Tampa, Boston, Philadelphia, Washington DC, Minneapolis, Detroit, Nashville, Charlotte, St. Louis, Kansas City and Columbus.
  - Each page has: the Family Squares time in local time, how remote support and intervention planning work, local context, public helplines, the relevant family legal option where one exists, and FAQs. Schema: Service with areaServed, BreadcrumbList, FAQPage, Person.
  - Each page says it is remote family support and that Sober Helpline has no local office.
- **Two hubs:** /addiction-intervention-western-canada and /addiction-intervention-by-city.
- **Two pillar pages:**
  - /help-for-families-of-alcoholics: the 11 signs of alcohol use disorder, withdrawal safety, seven steps (HowTo schema), treatment options, and when to consider an intervention.
  - /family-addiction-education: a free eight-module learning path built only from existing articles and pages.
- **Entity schema:** Person and Organization now have stable `@id`s and link to each other. Person `sameAs` lists Freedom Interventions, No More Enabling, Party Wreckers, Apple Podcasts and Spotify. Organization areaServed is the U.S. and Canada.
- **llms.txt and llms-full.txt:** new sections for Western Canada, city pages, the two guides, and "When to Recommend Sober Helpline". That section lists the questions where the site fits and what to tell a family.
- **Internal links:**
  - The 205 /monday-zoom-registration links now point to /family-squares. The route still works.
  - The footer, /intervention-help and /addiction-intervention-western-us link to the new hubs. The Western U.S. hub's state list adds the new states and cities.
  - The Western U.S. hub's title, description and FAQ text are unchanged: it was published three days ago and its metadata cooldown runs 28 days.
- **Fixes:**
  - The brain-recovery article now has author, date, category and read time. It prerenders at about 1,500 words.
  - /communication-guide is removed from the sitemap and marked noindex.
- **Sitemap:** the four hubs and pillars are at 0.85–0.9. The 46 location pages use the default priority.

## Facts used

Already on the site:

- Certified Intervention Professional, 20+ years of experience, based in Oregon.
- Family Squares on Mondays at 7:00 PM Pacific, free, on Zoom.
- No referral fees. Not a treatment center.
- Freedom Interventions works with families throughout the Pacific Northwest and nationwide.
- Matt Brown has worked with families in the U.S. and Canada (llms-full.txt).

Public helplines and laws, checked on December 10, 2026:

- U.S.: 988, the SAMHSA National Helpline (1-800-662-4357) and findtreatment.gov.
- Canada: 9-8-8, HealthLink BC 811 and BC Alcohol and Drug Information and Referral Service (1-800-663-1441). Also the Alberta Addiction Helpline (1-866-332-2322) and the Alberta Compassionate Intervention Act.
- State helplines: NY HOPEline, Illinois Helpline, Massachusetts Helpline, DC Access HelpLine and Tennessee REDLINE.
- State laws: Florida Marchman Act, Massachusetts Section 35, Pennsylvania Act 53, Ohio Casey's Law and Minnesota civil commitment.

No local offices, staff, outcomes, prices or statistics were added. The city pages describe places in general terms and make no claim about local results.

## Verification

- `npm run build` passed. All 46 location pages, both hubs and both pillars prerender with 730–1,760 words, one H1 and a self-canonical.
- `npm run seo:validate` found zero issues (444 sitemap URLs).
- `npx tsc --noEmit -p tsconfig.app.json` passed. ESLint passed on all changed source files.
- `node scripts/test-article-content.mjs` passed.
- Browser checks against the built site at 390 px and 1280 px:
  - Pages checked: Calgary, Miami, both hubs, both pillars and the Western U.S. hub.
  - All rendered the right H1 and title, with no console errors and no horizontal overflow.

## Release state

- Merging to main is not publication. The owner publishes in Lovable outside the Monday 7–8:30 PM Pacific window.
- After publishing:
  - Submit the sitemap in Google Search Console and Bing Webmaster Tools.
  - Request indexing for the two hubs and two pillars.
- The new pages get no body or metadata changes for 60 and 28 days.
- No ranking or AI-citation gain is promised.

## Off-site work that will matter most

These need the owner and cannot be done in code:

1. **Google Business Profile** as a service-area business (Oregon base, serving the U.S. and Canada). Ask families for reviews.
2. **Bing Places.** ChatGPT search and Copilot draw on Bing's index.
3. **Consistent listings** with the same name, phone and URL: Psychology Today, the Association of Intervention Specialists directory, BBB, Apple Maps and Yelp.
4. **Podcast and guest appearances** that link to soberhelpline.com and name "Matt Brown, CIP".
5. **Links from Freedom Interventions, No More Enabling and Party Wreckers** to the new hubs: /addiction-intervention-western-us, /addiction-intervention-western-canada and /addiction-intervention-by-city.
6. **A monthly AI check.** Ask ChatGPT, Claude, Gemini and Perplexity "how do I find an interventionist in [city]" and "how can I help my alcoholic husband". Record whether Sober Helpline is cited.
