import test from 'node:test';
import assert from 'node:assert/strict';
import { stockBalance } from '../src/core.mjs';

// Small deterministic PRNG (mulberry32) so every run replays the same sequences.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Build a valid sequence: an 'out' never exceeds the running balance.
// Returns the movements and an independently tracked expected balance.
function buildSequence(seed, length) {
  const next = rng(seed);
  const movements = [];
  let expected = 0;
  for (let i = 0; i < length; i++) {
    const canOut = expected > 0 && next() < 0.5;
    if (canOut) {
      const quantity = 1 + Math.floor(next() * expected);
      movements.push({ type: 'out', quantity });
      expected -= quantity;
    } else {
      const quantity = 1 + Math.floor(next() * 100);
      movements.push({ type: 'in', quantity });
      expected += quantity;
    }
  }
  return { movements, expected };
}

for (const length of [0, 1, 2, 10, 100, 1000]) {
  test(`replaying ${length} seeded movements matches the expected balance`, () => {
    for (const seed of [1, 2, 3, 42]) {
      const { movements, expected } = buildSequence(seed, length);
      const snapshot = JSON.stringify(movements);
      assert.equal(stockBalance(movements), expected);
      assert.equal(JSON.stringify(movements), snapshot);
    }
  });
}

test('a sequence that drains stock to exactly zero replays to zero', () => {
  const movements = [
    { type: 'in', quantity: 7 },
    { type: 'out', quantity: 3 },
    { type: 'out', quantity: 4 },
  ];
  assert.equal(stockBalance(movements), 0);
});
