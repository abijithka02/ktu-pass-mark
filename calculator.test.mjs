import test from 'node:test';
import assert from 'node:assert/strict';
import { requiredEse } from './calculator.mjs';

test('the ESE floor applies even with full internal marks', () => {
  assert.equal(requiredEse(40).required, 24);
  assert.equal(requiredEse(26).required, 24);
});

test('the combined minimum determines the target below 26 internal marks', () => {
  assert.equal(requiredEse(25).required, 25);
  assert.equal(requiredEse(10).required, 40);
  assert.equal(requiredEse(0).required, 50);
});

test('rejects impossible and fractional internal marks', () => {
  for (const value of [-1, 41, 25.5, NaN, '25']) {
    assert.throws(() => requiredEse(value), RangeError);
  }
});
