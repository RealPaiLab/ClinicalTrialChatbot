import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { loadSettings } from '#config';

const REQUIRED = {
  BETTER_AUTH_URL: 'http://localhost:3001',
  BETTER_AUTH_SECRET: 'x'.repeat(32),
  POSTGRES_PASSWORD: 'p@ss word',
};

describe('loadSettings', () => {
  it('fills defaults and builds an escaped database url', () => {
    const settings = loadSettings(REQUIRED);

    assert.equal(settings.environment, 'development');
    assert.equal(settings.isProduction, false);
    assert.equal(settings.port, 3001);
    assert.deepEqual(settings.trustedOrigins, []);
    assert.equal(settings.databaseUrl, 'postgresql://ctc:p%40ss%20word@localhost:5432/ctc_db');
  });

  it('splits trusted origins and coerces numeric ports', () => {
    const settings = loadSettings({
      ...REQUIRED,
      ENVIRONMENT: 'production',
      PORT: '4000',
      TRUSTED_ORIGINS: ' https://a.test , ,https://b.test',
    });

    assert.equal(settings.isProduction, true);
    assert.equal(settings.port, 4000);
    assert.deepEqual(settings.trustedOrigins, ['https://a.test', 'https://b.test']);
  });

  it('names every invalid variable instead of starting', () => {
    assert.throws(
      () => loadSettings({ ENVIRONMENT: 'prod', BETTER_AUTH_SECRET: 'short' }),
      (error: Error) =>
        ['ENVIRONMENT', 'BETTER_AUTH_URL', 'BETTER_AUTH_SECRET', 'POSTGRES_PASSWORD'].every(
          (name) => error.message.includes(name)
        )
    );
  });
});
