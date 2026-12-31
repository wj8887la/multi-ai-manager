const test = require('node:test');
const assert = require('node:assert/strict');
const { randomBytes } = require('node:crypto');
const { SecurityCryptoService } = require('../dist/modules/security/security-crypto.service.js');

test('password hashes verify only the original password', async () => {
  const service = new SecurityCryptoService();
  const encoded = await service.hashPassword('correct horse battery staple');
  assert.equal(await service.verifyPassword('correct horse battery staple', encoded), true);
  assert.equal(await service.verifyPassword('incorrect password', encoded), false);
});

test('refresh tokens are random and stored as one-way hashes', () => {
  const service = new SecurityCryptoService();
  const first = service.createRefreshToken();
  const second = service.createRefreshToken();
  assert.notEqual(first, second);
  assert.notEqual(service.hashRefreshToken(first), first);
  assert.equal(service.hashRefreshToken(first), service.hashRefreshToken(first));
});

test('credential encryption binds ciphertext to account and credential kind', () => {
  const previousKey = process.env.CREDENTIAL_ENCRYPTION_KEY;
  const previousVersion = process.env.CREDENTIAL_ENCRYPTION_KEY_VERSION;
  process.env.CREDENTIAL_ENCRYPTION_KEY = randomBytes(32).toString('base64');
  process.env.CREDENTIAL_ENCRYPTION_KEY_VERSION = '1';

  try {
    const service = new SecurityCryptoService();
    const encrypted = service.encryptCredential('provider-secret', 'account-1', 'api-key');
    assert.equal(service.decryptCredential(encrypted, 'account-1', 'api-key'), 'provider-secret');
    assert.throws(() => service.decryptCredential(encrypted, 'account-2', 'api-key'));
    assert.throws(() => service.decryptCredential(encrypted, 'account-1', 'oauth-token'));
  } finally {
    if (previousKey === undefined) delete process.env.CREDENTIAL_ENCRYPTION_KEY;
    else process.env.CREDENTIAL_ENCRYPTION_KEY = previousKey;
    if (previousVersion === undefined) delete process.env.CREDENTIAL_ENCRYPTION_KEY_VERSION;
    else process.env.CREDENTIAL_ENCRYPTION_KEY_VERSION = previousVersion;
  }
});
