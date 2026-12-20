import assert from 'node:assert/strict';
import test from 'node:test';
import { androidLinks } from './android-app-links.mjs';

test('prelaunch delegates no links and a live build requires the Play certificate', () => {
  assert.deepEqual(androidLinks(), []);
  assert.throws(() => androidLinks('', true));
  assert.throws(() => androidLinks('AA:BB'));
});
test('app association normalizes multiple certificates and binds only the Android package', () => {
  const fingerprint = Array(32).fill('ab').join(':');
  const other = Array(32).fill('CD').join(':');
  const [link] = androidLinks(fingerprint + ', ' + other + ',' + fingerprint, true);
  assert.deepEqual(link.relation, ['delegate_permission/common.handle_all_urls']);
  assert.equal(link.target.namespace, 'android_app');
  assert.equal(link.target.package_name, 'com.soberhelplineapp');
  assert.deepEqual(link.target.sha256_cert_fingerprints, [fingerprint.toUpperCase(), other]);
});
