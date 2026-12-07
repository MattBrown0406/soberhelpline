# Full page text in the first HTML, and western U.S. intervention help — December 7, 2026

Goal: rank for intervention help for families in the western U.S. in Google, ChatGPT, Claude, Gemini and Perplexity.

## What the audit found

- AI crawlers (GPTBot, ClaudeBot, PerplexityBot) do not run JavaScript. Before this change they saw a 40–60 word noscript summary on every page except four pilot articles. The median indexable page showed them 44 words.
- 343 of 516 indexable titles were cut mid-word with "..." to fit 60 characters.
- The first HTML carried no FAQ, Person or breadcrumb schema (those were added by JavaScript only).
- No page targeted intervention help across the western states. The state and city pages mentioned intervention in one sentence or not at all.
- /addiction-assessment had no H1.
- 27 pages showed two identical WhatsApp buttons side by side.
- llms.txt said "65+ articles" (there are 200+) and had nothing on intervention help by region.

## What changed

- **Full page text at build time** (`scripts/prerender-routes.mjs`, `src/lib/publicPagePrerender.tsx`).
  - Every indexable route in the sitemap, plus every article and family answer, is rendered once as a signed-out visitor sees it, inside the site layout.
  - The page's own JSON-LD goes into the head. Its code chunk is preloaded.
  - Pages that fail, ask for noindex, or show fewer than 80 words before data loads keep the old noscript shell: the membership, booking, assessment, provider directory and Monday registration pages.
  - The browser app still starts with createRoot (no hydration). While a page's code loads, it shows this same markup instead of a spinner (`src/lib/prerenderedMain.ts`, `RouteLoadingFallback`).
- **Result:** 498 pages carry full text. The median indexable page now shows crawlers about 1,000 words.
- **Titles and descriptions** are cut at a word boundary. Over-long titles lose the " | Sober Helpline" suffix before any words are cut (`src/lib/seoTitle.ts`, kept in step with the prerender script).
- **New page `/addiction-intervention-western-us`.**
  - Planning by phone or video with Matt Brown. In-person interventions are arranged through Freedom Interventions.
  - Links to the 9 western state pages and their 39 city pages.
  - Six FAQs. Service, BreadcrumbList, FAQPage and Person schema.
  - In the sitemap at 0.9, the footer, /intervention-help and llms.txt.
- **"Considering an intervention in {place}?"** section on all 10 state pages and 43 city pages (`InterventionHelpCallout`). Texas pages link to /intervention-help, not the western hub.
- robots.txt names ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot and Applebot-Extended. All were already allowed via `*`.
- /addiction-assessment heading is now an H1 (same look).
- Duplicate WhatsApp buttons removed.

## Facts used

All are already on the site or on freedominterventions.com:

- certified interventionist
- 20+ years of experience
- based in Oregon
- Family Squares on Mondays at 7:00 PM Pacific
- no referral fees
- Freedom Interventions works with families throughout the Pacific Northwest and nationwide

No local offices, staff, outcomes, prices or statistics were added.

## Verification

- `npm run build` passed. `npm run seo:validate` found zero issues.
- `npx tsc --noEmit -p tsconfig.app.json` passed.
- `node scripts/test-article-content.mjs` passed.
- Browser checks against the built site:
  - The new page, Portland, Oregon at 375 px, the Monday registration form, a pilot article and the home page showed no console errors and no horizontal overflow.
  - Each had one H1 and one canonical.
  - The state page still matched every regional test assertion.
- The Playwright suites were not run: their browser is not installed on this machine.

## Release state

- Merging to main is not publication. The owner publishes in Lovable outside the Monday 7–8:30 PM Pacific window.
- After publishing, check the live HTML with curl, without JavaScript.
- No ranking or AI-citation gain is promised. Watch Search Console and referral traffic for 28 days.
