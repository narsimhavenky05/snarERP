import test from 'node:test';
import assert from 'node:assert/strict';
import { isLowStock } from '../src/low-stock.mjs';

test('is low when on-hand equals the threshold (inclusive)', () => {
  assert.equal(isLowStock(5, 5), true);
});

test('is low when on-hand is below the threshold', () => {
  assert.equal(isLowStock(4, 5), true);
});

test('is not low when on-hand is above the threshold', () => {
  assert.equal(isLowStock(6, 5), false);
});

test('handles zero on-hand and zero threshold', () => {
  assert.equal(isLowStock(0, 3), true);
  assert.equal(isLowStock(0, 0), true);
  assert.equal(isLowStock(1, 0), false);
});

test('rejects malformed and unsafe values', () => {
  for (const bad of [undefined, null, '5', 1.5, -1, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => isLowStock(bad, 1), TypeError);
    assert.throws(() => isLowStock(1, bad), TypeError);
  }
  assert.equal(isLowStock(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER), true);
});
