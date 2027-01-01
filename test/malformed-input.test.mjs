import test from 'node:test';
import assert from 'node:assert/strict';
import { stockBalance } from '../src/core.mjs';

test('rejects non-array ledgers', () => {
  for (const bad of [undefined, null, 'in', 5, {}, { length: 0 }]) {
    assert.throws(() => stockBalance(bad), TypeError);
  }
});

test('rejects null or non-object entries', () => {
  assert.throws(() => stockBalance([null]), TypeError);
  assert.throws(() => stockBalance([undefined]), TypeError);
  assert.throws(() => stockBalance([{ type: 'in', quantity: 1 }, null]), TypeError);
});

test('rejects movements with missing fields', () => {
  assert.throws(() => stockBalance([{}]), TypeError);
  assert.throws(() => stockBalance([{ type: 'in' }]), TypeError);
  assert.throws(() => stockBalance([{ quantity: 1 }]), TypeError);
});

test('rejects string, negative and non-finite quantities', () => {
  assert.throws(() => stockBalance([{ type: 'in', quantity: '5' }]), TypeError);
  assert.throws(() => stockBalance([{ type: 'in', quantity: -1 }]), TypeError);
  assert.throws(() => stockBalance([{ type: 'out', quantity: -1 }]), TypeError);
  assert.throws(() => stockBalance([{ type: 'in', quantity: NaN }]), TypeError);
  assert.throws(() => stockBalance([{ type: 'in', quantity: Infinity }]), TypeError);
});

test('does not modify valid input arrays or movement objects', () => {
  const movements = [
    { type: 'in', quantity: 10 },
    { type: 'out', quantity: 4 },
  ];
  const snapshot = JSON.parse(JSON.stringify(movements));
  const refs = [...movements];
  for (const m of movements) Object.freeze(m);
  Object.freeze(movements);

  assert.equal(stockBalance(movements), 6);
  assert.deepEqual(movements, snapshot);
  assert.equal(movements.length, refs.length);
  movements.forEach((m, i) => assert.equal(m, refs[i]));
});
