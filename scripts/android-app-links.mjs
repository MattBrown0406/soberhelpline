import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

// Use the public Play app signing certificate, never the EAS upload certificate.
export function androidLinks(value, live = false) {
  if (!value?.trim() && !live) return [];
  const fingerprints = (value || '').split(',').map(s => s.trim().toUpperCase());
  if (fingerprints.some(s => !/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(s))) {
    throw new Error('Set GOOGLE_PLAY_APP_SIGNING_SHA256 to the colon-separated SHA-256 from Play App signing.');
  }
  return [{
    relation: ['delegate_permission/common.handle_all_urls'],
    target: {
      namespace: 'android_app',
      package_name: 'com.soberhelplineapp',
      sha256_cert_fingerprints: [...new Set(fingerprints)],
    },
  }];
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const env = loadEnv('production', process.cwd(), ['GOOGLE_PLAY_', 'VITE_GOOGLE_PLAY_']);
  const links = androidLinks(env.GOOGLE_PLAY_APP_SIGNING_SHA256, env.VITE_GOOGLE_PLAY_LIVE === 'true');
  const dir = path.resolve('dist/.well-known');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'assetlinks.json'), JSON.stringify(links, null, 2) + '\n');
  console.log(links.length ? 'Play App Links generated' : 'Play App Links inactive pending signing fingerprint');
}
