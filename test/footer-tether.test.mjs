import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8');

test('footer entry mirrors the account row', () => {
  assert.match(source, /settingsArea/);
  assert.match(source, /triggerRow/);
  assert.match(source, /footerReferenceLabel/);
  assert.match(source, /MutationObserver/);
  assert.doesNotMatch(source, /shub-footer-wide/);
});
