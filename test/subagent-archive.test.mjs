import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8');

test('archiving is offered for subagents', () => {
  assert.match(source, /\n\s+e\(IconButton, \{ name: 'archive', title: row\.archived/);
});
