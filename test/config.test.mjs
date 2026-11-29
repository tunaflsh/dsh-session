import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FEATURE_DEFAULTS, normalizeFeatures, resolveSessionRoot } from '../lib/index.js';

test('session root follows DSH_HOME and keeps an explicit override', () => {
  const previous = process.env.DSH_HOME;
  try {
    process.env.DSH_HOME = '/tmp/dsh-home-test';
    assert.equal(resolveSessionRoot({}), '/tmp/dsh-home-test/sessions');
    assert.equal(resolveSessionRoot({ root: '/tmp/custom-sessions' }), '/tmp/custom-sessions');

    delete process.env.DSH_HOME;
    assert.match(resolveSessionRoot({}), /\/\.dsh\/sessions$/);
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previous;
  }
});

test('feature toggles accept only known boolean switches', () => {
  assert.deepEqual(normalizeFeatures(undefined), FEATURE_DEFAULTS);
  assert.deepEqual(normalizeFeatures({}), FEATURE_DEFAULTS);
  const result = normalizeFeatures({ pin: false, move: 'no', bogus: false });
  assert.equal(result.pin, false);
  assert.equal(result.move, true);
  assert.equal('bogus' in result, false);
});
