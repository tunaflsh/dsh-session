import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveSessionRoot } from '../lib/index.js';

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
