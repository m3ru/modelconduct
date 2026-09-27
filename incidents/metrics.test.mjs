import { test } from 'node:test';
import assert from 'node:assert/strict';
import { occurrenceBins, delayBins } from './metrics.mjs';
const item = (start, end = start, disclosed = '2026-09-23') => ({occurred_ranges: [{start, end}], disclosed_range: {start: disclosed, end: disclosed}});
test('quarterly bins count each incident once and keep uncertain dates separate', () => {
  const d = item('2026-05-08'); d.occurred_ranges.push({start:'2026-09-01',end:'2026-09-01'});
  const r = occurrenceBins([d,item('2026-07-01'),item('2026-05-01','2026-07-31'),item(null,'2026-07-31')]);
  assert.deepEqual(r.bins.map(b=>b.count),[1,1]); assert.equal(r.uncertain,2);
});
test('delay ranges are counted only if the entire interval fits a bin', () => {
  const r = delayBins([item('2026-09-23'),item('2026-09-20'),item('2026-09-16'),item('2026-09-15'),item('2026-09-15','2026-09-16'),item(null,'2026-07-31')]);
  assert.deepEqual(r.bins.map(b=>b.count),[1,2,1,0,0,0,0]); assert.equal(r.uncertain,2);
  assert.equal(delayBins([item('2026-09-24')]).uncertain,1);
});
test('empty charts remain valid', () => {
 assert.deepEqual(occurrenceBins([]),{bins:[],uncertain:0}); assert.equal(delayBins([]).bins.reduce((s,b)=>s+b.count,0),0);
});
