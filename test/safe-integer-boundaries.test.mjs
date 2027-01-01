import test from 'node:test';
import assert from 'node:assert/strict';
import { stockBalance } from '../src/core.mjs';

const MAX = Number.MAX_SAFE_INTEGER;

test('exact MAX_SAFE_INTEGER followed by outgoing stock', () => {
  assert.equal(stockBalance([{ type: 'in', quantity: MAX }, { type: 'out', quantity: 1 }]), MAX - 1);
  assert.equal(stockBalance([{ type: 'in', quantity: MAX }, { type: 'out', quantity: MAX }]), 0);
});

test('zero balance reached through multiple movements', () => {
  const movements = [
    { type: 'in', quantity: 5 },
    { type: 'out', quantity: 2 },
    { type: 'in', quantity: 1 },
    { type: 'out', quantity: 4 },
  ];
  assert.equal(stockBalance(movements), 0);
});

test('temporary overflow is rejected even if a later out would fix it', () => {
  const movements = [
    { type: 'in', quantity: MAX },
    { type: 'in', quantity: 1 },
    { type: 'out', quantity: 1 },
  ];
  assert.throws(() => stockBalance(movements), RangeError);
});

test('transient negative stock is rejected even if a later in would fix it', () => {
  const movements = [
    { type: 'out', quantity: 1 },
    { type: 'in', quantity: 2 },
  ];
  assert.throws(() => stockBalance(movements), RangeError);
});
