const test = require('node:test');
const assert = require('node:assert');
const { checkOptions, deadlines } = require('../rules.js');
const run = (o) => checkOptions({ hours: 100, fare: 1000, status: 'c', tatkal: false, who: 'none', ...o });

test('deduction windows', () => {
  for (const [hours, expected] of [[100, null], [72, 250], [24, 250], [23, 500], [8, 500], [7, 1000]])
    assert.strictEqual(run({ hours }).deduction, expected, `${hours}h`);
});
test('name change', () => {
  assert.strictEqual(run({ who: 'fam' }).nameChange, 'possible');
  assert.strictEqual(run({ who: 'fam', hours: 23 }).nameChange, 'too-late');
  assert.strictEqual(run({ who: 'other' }).nameChange, 'not-allowed');
});
test('invalid input', () => {
  assert.ok(run({ fare: 0 }).error);
  assert.ok(run({ hours: -1 }).error);
});
test('tatkal, RAC and deadlines', () => {
  assert.strictEqual(run({ tatkal: true }).deduction, 1000);
  assert.ok(run({ status: 'r' }).error);
  assert.strictEqual(deadlines(100 * 36e5, { who: 'fam' }, 0).length, 4);
  assert.strictEqual(deadlines(10 * 36e5, { who: 'none' }, 0).length, 1);
});
