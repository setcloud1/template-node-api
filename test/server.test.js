import assert from 'node:assert/strict';
import test from 'node:test';

test('template metadata declares the health route', async () => {
  const manifest = await import('../setcloud.template.json', { with: { type: 'json' } });
  assert.equal(manifest.default.default.healthCheckPath, '/health');
  assert.equal(manifest.default.default.runtime, 'container');
});
