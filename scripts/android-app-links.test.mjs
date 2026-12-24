import assert from 'node:assert/strict';
import test from 'node:test';
import { androidLinks } from './android-app-links.mjs';

test('default association matches the Play Console Digital Asset Links statement', () => {
  for (const value of [undefined, '', '  ']) {
    const [link] = androidLinks(value);
    assert.equal(link.target.package_name, 'com.soberhelplineapp');
    assert.deepEqual(link.target.sha256_cert_fingerprints, [
      '21:C2:DB:74:4F:44:65:99:0F:A8:69:4C:98:69:5C:E0:DB:94:2D:8F:E1:BB:FA:0D:95:F0:16:BE:A4:45:B8:25',
    ]);
  }
});

test('malformed overrides stop the build', () => {
  assert.throws(() => androidLinks('AA:BB'));
  assert.throws(() => androidLinks(Array(32).fill('AB').join(':') + ','));
});

test('app association normalizes multiple certificates and binds only the Android package', () => {
  const fingerprint = Array(32).fill('ab').join(':');
  const other = Array(32).fill('CD').join(':');
  const [link] = androidLinks(fingerprint + ', ' + other + ',' + fingerprint);
  assert.deepEqual(link.relation, ['delegate_permission/common.handle_all_urls']);
  assert.equal(link.target.namespace, 'android_app');
  assert.equal(link.target.package_name, 'com.soberhelplineapp');
  assert.deepEqual(link.target.sha256_cert_fingerprints, [fingerprint.toUpperCase(), other]);
});
