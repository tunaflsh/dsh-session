import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8');

test('client exposes the More-menu entry', () => {
  assert.match(source, /ctx\.slots\.inject\('sidebar\.panellist\.actions'/);
  assert.match(source, /MenuItemButton/);
  assert.match(source, /dshs-switch/);
  assert.match(source, /setMoreEntry/);
});
