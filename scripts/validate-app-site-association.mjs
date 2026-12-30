// Verify Android App Links and iOS Universal Links in public and in the built site.
// Universal links: https://soberhelpline.com/app and /app/* open the Sober Helpline
// iOS app (Apple Team ID 4D2KRG86P2, bundle id com.soberhelplineapp).
//
// iOS (through Apple's CDN) reads https://soberhelpline.com/.well-known/apple-app-site-association.
// It must be served at exactly that path (no extension), as valid JSON, over HTTPS,
// with no redirect. This check fails the build when the file is missing, is not
// valid JSON, does not match the contract, or did not reach the build output.
//
// Run: node scripts/validate-app-site-association.mjs
// (part of `npm run build` and `npm run seo:validate`). After a build it also checks
// dist/.well-known/apple-app-site-association is a byte-for-byte copy.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

export const APP_SITE_ASSOCIATION_PATH = '.well-known/apple-app-site-association';

const ANDROID_PATH = '.well-known/assetlinks.json';
// Match Play Console's app signing certificate, not the local upload key.
const EXPECTED_ANDROID = [{
  relation: ['delegate_permission/common.handle_all_urls'],
  target: {
    namespace: 'android_app',
    package_name: 'com.soberhelplineapp',
    sha256_cert_fingerprints: ['21:C2:DB:74:4F:44:65:99:0F:A8:69:4C:98:69:5C:E0:DB:94:2D:8F:E1:BB:FA:0D:95:F0:16:BE:A4:45:B8:25'],
  },
}];

// The exact applinks section from the app ⇄ website contract (2026-10-03, §A).
export const EXPECTED_APPLINKS = {
  details: [
    {
      appIDs: ['4D2KRG86P2.com.soberhelplineapp'],
      components: [
        { '/': '/app' },
        { '/': '/app/*' },
      ],
    },
  ],
};

// Other top-level services Apple defines; allowed so they can be added later.
const KNOWN_SERVICES = new Set(['applinks', 'webcredentials', 'appclips', 'activitycontinuation']);
// Apple's limit for the uncompressed file.
const MAX_BYTES = 128 * 1024;

function checkFile(file, label, android) {
  const issues = [];
  let stat;
  try {
    stat = fs.lstatSync(file);
  } catch {
    return { issues: [`${label}: missing (${path.relative(process.cwd(), file)}).`], bytes: null };
  }
  if (!stat.isFile()) return { issues: [`${label}: is not a regular file.`], bytes: null };
  if (stat.size === 0) return { issues: [`${label}: is empty.`], bytes: null };
  if (!android && stat.size > MAX_BYTES) issues.push(`${label}: is ${stat.size} bytes; Apple's limit is ${MAX_BYTES}.`);

  const bytes = fs.readFileSync(file);
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) issues.push(`${label}: starts with a byte-order mark.`);

  let parsed;
  try {
    parsed = JSON.parse(bytes.toString('utf8'));
  } catch (error) {
    issues.push(`${label}: is not valid JSON (${error.message}).`);
    return { issues, bytes };
  }

  if (android) {
    if (!isDeepStrictEqual(parsed, EXPECTED_ANDROID)) {
      issues.push(`${label}: must match the Play signing certificate, package and link-handling permission.`);
    }
    return { issues, bytes };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    issues.push(`${label}: top level must be a JSON object.`);
    return { issues, bytes };
  }
  for (const key of Object.keys(parsed)) {
    if (!KNOWN_SERVICES.has(key)) issues.push(`${label}: unknown top-level key "${key}".`);
  }
  if (!isDeepStrictEqual(parsed.applinks, EXPECTED_APPLINKS)) {
    issues.push(
      `${label}: "applinks" must be exactly ${JSON.stringify(EXPECTED_APPLINKS)} ` +
        `(found ${JSON.stringify(parsed.applinks ?? null)}).`,
    );
  }
  return { issues, bytes };
}

/**
 * Returns a list of problems (empty when everything is fine).
 * `distDir` is checked only when it exists (i.e. after `vite build`).
 */
export function validateAppSiteAssociation({ root = process.cwd(), distDir = path.join(root, 'dist') } = {}) {
  const issues = [];
  for (const relative of [APP_SITE_ASSOCIATION_PATH, ANDROID_PATH]) {
    const android = relative === ANDROID_PATH;
    const source = checkFile(path.join(root, 'public', relative), `public/${relative}`, android);
    issues.push(...source.issues);
    if (!fs.existsSync(distDir)) continue;
    const built = checkFile(path.join(distDir, relative), `dist/${relative}`, android);
    issues.push(...built.issues);
    if (source.bytes && built.bytes && !source.bytes.equals(built.bytes)) {
      issues.push(`dist/${relative}: differs from public/${relative}.`);
    }
    if (fs.existsSync(path.join(distDir, `${relative}.html`))) {
      issues.push(`dist/${relative}.html exists and could shadow the association file.`);
    }
  }
  return issues;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const issues = validateAppSiteAssociation();
  if (issues.length) {
    console.error('App link association check failed:');
    for (const issue of issues) console.error(`  - ${issue}`);
    process.exit(1);
  }
  console.log(`App links OK (${APP_SITE_ASSOCIATION_PATH}, ${ANDROID_PATH})`);
}
