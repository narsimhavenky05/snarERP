import assert from 'node:assert/strict';
import { stockBalance } from '../src/core.mjs';
assert.equal(stockBalance([{type:'in',quantity:10},{type:'out',quantity:3}]),7);
assert.throws(()=>stockBalance([{type:'out',quantity:1}]),RangeError);
assert.throws(()=>stockBalance([{type:'in',quantity:0}]),TypeError);
