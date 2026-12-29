# Sober Helpline on Google Play

Use the transferred app with package `com.soberhelplineapp`. Its Android manifest accepts the HTTPS host soberhelpline.com only for /app and /app/*.

1. The build uses the public SHA-256 from the Digital Asset Links statement in Play Console → Protected with Play → Play Store protection → Manage Play app signing. It was verified on December 24, 2026. During key rotation, update the default and test fixture or override the complete list with `GOOGLE_PLAY_APP_SIGNING_SHA256`. Separate multiple colon-formatted Play signing fingerprints with commas. Never use the EAS upload certificate.
2. Keep `VITE_GOOGLE_PLAY_LIVE` unset while testing. Run `npm run build` to generate the association without promoting the listing.
3. Verify https://soberhelpline.com/.well-known/assetlinks.json returns the expected certificate directly with HTTP 200 and application/json. Check https://soberhelpline.com/.well-known/apple-app-site-association still works.
4. Install from a Play testing track. Run `adb shell pm get-app-links com.soberhelplineapp`. Check that soberhelpline.com is verified. Open https://soberhelpline.com/app/chat from a different app, then try /app/settings and /app/family-squares. The root site and /privacy should stay on the web. Check the browser fallback on a phone without Sober Helpline installed.
5. Once https://play.google.com/store/apps/details?id=com.soberhelplineapp works for a non-tester in a launch country, set `VITE_GOOGLE_PLAY_LIVE=true` and rebuild the site. This enables the download link and switches the kiosk QR to the two-store page. Unset the flag and rebuild if the listing becomes unavailable.

Run `node --test scripts/android-app-links.test.mjs` for the default association and certificate format checks. No private signing keys belong on the website.
