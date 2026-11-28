import test from 'node:test';
import assert from 'node:assert/strict';
import { footRegions, legRegions, normalizeRegionIds, toggleRegionId } from './anatomy-regions.mjs';

test('numeric saved regions can be deselected and mixed IDs are deduplicated', () => {
  assert.deepEqual(normalizeRegionIds([1, '1', 27, ' 27 ', null]), ['1', '27']);
  assert.deepEqual(toggleRegionId([1, 27], '1'), ['27']);
  assert.deepEqual(toggleRegionId([1], '27'), ['1', '27']);
  assert.deepEqual(normalizeRegionIds('[1,"27"]'), ['1', '27']);
  assert.deepEqual(normalizeRegionIds(undefined), []);
});

test('legacy foot IDs are preserved and regions 26 and 27 select independently', () => {
  const ids = footRegions.map(region => region.id);
  assert.equal(ids.length, 115);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.includes('26'));
  assert.ok(ids.includes('27'));
  assert.ok(ids.includes('119'));
  assert.deepEqual(toggleRegionId(['26'], '27'), ['26', '27']);
  assert.deepEqual(toggleRegionId(['26', '27'], '27'), ['26']);
});

test('all foot and leg hit regions fit their image coordinate systems', () => {
  for (const [regions, width, height] of [[footRegions, 600, 694], [legRegions, 1142, 609]]) {
    assert.equal(new Set(regions.map(region => region.id)).size, regions.length);
    for (const region of regions) {
      assert.ok(region.x >= 0 && region.y >= 0, region.label);
      assert.ok(region.width > 0 && region.height > 0, region.label);
      assert.ok(region.x + region.width <= width, region.label);
      assert.ok(region.y + region.height <= height, region.label);
    }
  }
  assert.equal(legRegions.length, 20);
  assert.equal(legRegions[0].id, '1');
  assert.equal(legRegions.at(-1).id, '20');
});
