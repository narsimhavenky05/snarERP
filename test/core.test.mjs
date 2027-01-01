import test from 'node:test';
import assert from 'node:assert/strict';
import { stockBalance } from '../src/core.mjs';

test('sums valid movements into a balance', () => {
  assert.equal(stockBalance([{type:'in',quantity:10},{type:'out',quantity:3}]),7);
  assert.equal(stockBalance([]), 0);
});

test('rejects invalid movements', () => {
  assert.throws(()=>stockBalance([{type:'in',quantity:0}]),TypeError);
  assert.throws(() => stockBalance([{ type: 'return', quantity: 1 }]), TypeError);
  assert.throws(() => stockBalance([{ type: 'in', quantity: 1.5 }]), TypeError);
});

test('rejects a movement that makes stock negative', () => {
  assert.throws(()=>stockBalance([{type:'out',quantity:1}]),RangeError);
});

test('handles the safe-integer overflow boundary', () => {
  const full = { type: 'in', quantity: Number.MAX_SAFE_INTEGER };
  assert.equal(stockBalance([full]), Number.MAX_SAFE_INTEGER);
  assert.throws(() => stockBalance([full, { type: 'in', quantity: 1 }]), RangeError);
  assert.throws(() => stockBalance([{ type: 'in', quantity: Number.MAX_SAFE_INTEGER + 1 }]), TypeError);
});
