import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-tenant-quota-meter', async () => {
  assert.equal(mod.meterUsage(105, 100, 200).overage, 6);
});
