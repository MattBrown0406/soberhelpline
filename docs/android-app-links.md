# Sober Helpline on Google Play

Use the transferred app with package `com.soberhelplineapp`. Its Android manifest accepts the HTTPS host soberhelpline.com only for /app and /app/*.

1. In Play Console, open App integrity and copy the SHA-256 fingerprint under **App signing key certificate**. The EAS upload certificate serves a different purpose. Set `GOOGLE_PLAY_APP_SIGNING_SHA256` in the website build environment. When multiple Play signing certificates are in use, separate their colon-formatted fingerprints with commas.
2. Keep `VITE_GOOGLE_PLAY_LIVE` unset while testing. Build with `npm run build`. With no fingerprint the build publishes an empty association array. With the fingerprint it publishes the Android association without promoting an unpublished app.
3. Verify https://soberhelpline.com/.well-known/assetlinks.json returns the expected certificate directly with HTTP 200 and application/json. Check https://soberhelpline.com/.well-known/apple-app-site-association still works.
4. Install from a Play testing track. Run `adb shell pm get-app-links com.soberhelplineapp`. Check that soberhelpline.com is verified. Open https://soberhelpline.com/app/chat from a different app, then try /app/settings and /app/family-squares. The root site and /privacy should stay on the web. Check the browser fallback on a phone without Sober Helpline installed.
5. Once https://play.google.com/store/apps/details?id=com.soberhelplineapp works for a non-tester in a launch country, set `VITE_GOOGLE_PLAY_LIVE=true` and rebuild the site. This enables the download link and switches the kiosk QR to the two-store page. Unset the flag and rebuild if the listing becomes unavailable.

Run `node --test scripts/android-app-links.test.mjs` for the certificate format and launch checks. No private signing keys belong on the website.
