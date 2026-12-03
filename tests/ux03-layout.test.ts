import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { containFit, worldToViewport, viewportToWorld, isInsideSafeBounds, rectsOverlap, touchTargetPolicy, layoutMode } from '../apps/web/src/lib/ux03-layout.ts';
import { validateContracts } from '../scripts/validate-ux03-layout-contracts.mjs';

const contracts = JSON.parse(await readFile(new URL('../docs/UX03/design-review/HF01.03/landscape-contracts.json', import.meta.url), 'utf8'));

test('contain transform centers without cropping and maps points in both directions', () => {
  const fit = containFit({ width: 1440, height: 810 }, { width: 1440, height: 900 });
  assert.equal(fit.scale, 1);
  assert.equal(fit.offsetY, 45);
  const point = { x: 312, y: 207 };
  const actual = viewportToWorld(worldToViewport(point, fit), fit);
  assert.ok(Math.abs(actual.x - point.x) < 1e-9);
  assert.ok(Math.abs(actual.y - point.y) < 1e-9);
});

test('safe bounds, overlap, touch policy and responsive fallback are explicit', () => {
  assert.equal(isInsideSafeBounds({ x: 32, y: 32, width: 100, height: 100 }, { width: 1440, height: 810 }, 32), true);
  assert.equal(isInsideSafeBounds({ x: 31, y: 32, width: 100, height: 100 }, { width: 1440, height: 810 }, 32), false);
  assert.equal(rectsOverlap({ x: 0, y: 0, width: 10, height: 10 }, { x: 9, y: 9, width: 10, height: 10 }), true);
  assert.equal(rectsOverlap({ x: 0, y: 0, width: 10, height: 10 }, { x: 10, y: 0, width: 10, height: 10 }), false);
  assert.equal(touchTargetPolicy(44, 44), 'pass');
  assert.equal(touchTargetPolicy(43, 44), 'reflow');
  assert.equal(layoutMode({ width: 844, height: 390 }), 'compact-flow');
  assert.equal(layoutMode({ width: 390, height: 844 }), 'portrait-flow');
  assert.throws(() => containFit({ width: 0, height: 810 }, { width: 1440, height: 810 }), RangeError);
  assert.throws(() => containFit({ width: 1440, height: 810 }, { width: Number.NaN, height: 810 }), RangeError);
});

test('all 15 contracts bind to canonical screens, places and all four runtime scenes', () => {
  assert.deepEqual(validateContracts(contracts), []);
});

test('contract validator rejects duplicate, missing and malformed contract input', () => {
  const duplicate = structuredClone(contracts);
  duplicate.screens[1].id = duplicate.screens[0].id;
  assert.ok(validateContracts(duplicate).some((error) => error.includes('unique')));
  const missing = structuredClone(contracts);
  missing.screens.pop();
  assert.ok(validateContracts(missing).some((error) => error.includes('exactly 15')));
  const malformed = structuredClone(contracts);
  malformed.screens[0].actions[0].rect = [0.9, 0.9, 0.3, 0.2];
  assert.ok(validateContracts(malformed).some((error) => error.includes('invalid normalized')));
  const collision = structuredClone(contracts);
  collision.screens.find((screen: { id: string }) => screen.id === 'S10').regionHotspots['water-safety'][1].hitRect = collision.screens.find((screen: { id: string }) => screen.id === 'S10').regionHotspots['water-safety'][0].hitRect;
  assert.ok(validateContracts(collision).some((error) => error.includes('overlapping hit rectangles')));
});
