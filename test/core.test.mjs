import assert from 'node:assert/strict';
import { stockBalance } from '../src/core.mjs';
assert.equal(stockBalance([{type:'in',quantity:10},{type:'out',quantity:3}]),7);
assert.throws(()=>stockBalance([{type:'out',quantity:1}]),RangeError);
assert.throws(()=>stockBalance([{type:'in',quantity:0}]),TypeError);

assert.equal(stockBalance([]), 0);
assert.throws(() => stockBalance([{ type: 'return', quantity: 1 }]), TypeError);
assert.throws(() => stockBalance([{ type: 'in', quantity: 1.5 }]), TypeError);

const full = { type: 'in', quantity: Number.MAX_SAFE_INTEGER };
assert.equal(stockBalance([full]), Number.MAX_SAFE_INTEGER);
assert.throws(() => stockBalance([full, { type: 'in', quantity: 1 }]), RangeError);
assert.throws(() => stockBalance([{ type: 'in', quantity: Number.MAX_SAFE_INTEGER + 1 }]), TypeError);
