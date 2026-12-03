import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { screens, places } from '../apps/web/src/lib/ux03-model.ts';
import { scenes } from '../apps/web/src/lib/ux02-scenes.ts';

export function validateContracts(data) {
  const errors = [];
  const fail = (message) => errors.push(message);
  if (data?.schemaVersion !== 1) fail('schemaVersion must be 1');
  if (!Array.isArray(data?.screens) || data.screens.length !== 15) fail('exactly 15 screen contracts are required');
  const expectedIds = screens.map((screen) => screen.id);
  const ids = (data?.screens ?? []).map((screen) => screen.id);
  if (new Set(ids).size !== ids.length) fail('screen IDs must be unique');
  if (expectedIds.some((id) => !ids.includes(id)) || ids.some((id) => !expectedIds.includes(id))) fail('contract IDs must exactly match runtime screen IDs');
  const eventAllowlist = new Set(['START','ADULT','COMPANION','BACK','GRADE_PAGE','GRADE','MAP','PLACE','STORY','CHAPTER','OBSERVE','INSPECT','GAMES','GAME_DONE','ROUTE','ROUTE_NODE','BACKTRACK','COLLECTION','JOURNAL','CANVAS_TOGGLE','LOCAL_VOICE','OFFLINE_CHECK','RESET_CONFIRM']);
  for (const contract of data?.screens ?? []) {
    if (!/^docs\/UX03\/design-review\/HF01\.02\/screens\/[0-9]{2}-[a-z-]+\.png$/.test(contract.sourcePng ?? '')) fail(`${contract.id}: invalid source PNG path`);
    if (!/^[a-f0-9]{64}$/.test(contract.sourceSha256 ?? '')) fail(`${contract.id}: source hash must be SHA-256`);
    if (!contract.sourceSha256Status?.includes('matched-extracted-package') || !contract.sourceSha256Status?.includes('ZIP container hash unavailable')) fail(`${contract.id}: item verification and ZIP container boundary must be explicit`);
    if (!Array.isArray(contract.actions) || contract.actions.length === 0) fail(`${contract.id}: at least one action binding is required`);
    for (const action of contract.actions ?? []) {
      if (!eventAllowlist.has(action.event)) fail(`${contract.id}: unbound event ${action.event}`);
      if (!Array.isArray(action.anchor) || action.anchor.length !== 2 || action.anchor.some((x) => !Number.isFinite(x) || x < 0 || x > 1)) fail(`${contract.id}: invalid anchor`);
      if (!Array.isArray(action.rect) || action.rect.length !== 4 || action.rect.some((x) => !Number.isFinite(x) || x < 0 || x > 1) || action.rect[0] + action.rect[2] > 1 || action.rect[1] + action.rect[3] > 1) fail(`${contract.id}: invalid normalized hit rectangle`);
    }
    const clickable = (contract.actions ?? []).filter((action) => action.rect?.length === 4 && !['ROUTE_NODE'].includes(action.event));
    for (let i = 0; i < clickable.length; i++) for (let j = i + 1; j < clickable.length; j++) {
      if (clickable[i].collisionGroup && clickable[j].collisionGroup && clickable[i].collisionGroup !== clickable[j].collisionGroup) continue;
      if (clickable[i].when && clickable[j].when && clickable[i].when !== clickable[j].when) continue;
      const a = clickable[i].rect, b = clickable[j].rect;
      if (a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1]) fail(`${contract.id}: overlapping action rectangles ${clickable[i].target} and ${clickable[j].target}`);
    }
  }
  const map = data?.screens?.find((screen) => screen.id === 'S04');
  const boundPlaces = new Set((map?.actions ?? []).filter((action) => action.event === 'PLACE').map((action) => action.target));
  for (const place of places) if (!boundPlaces.has(place.id)) fail(`S04: missing canonical place ${place.id}`);
  const discovery = data?.screens?.find((screen) => screen.id === 'S10');
  const regionBindings = discovery?.regionHotspots;
  if (!regionBindings || Object.keys(regionBindings).length !== 4) fail('S10: four region hotspot configurations are required');
  else for (const scene of Object.values(scenes)) {
    const configured = regionBindings[scene.region];
    if (!configured || configured.length !== scene.objects.length) fail(`S10: ${scene.region} must map every runtime hotspot`);
    else {
      for (const object of scene.objects) if (!configured.some((entry) => entry.id === object.id && entry.x === object.x && entry.y === object.y && Array.isArray(entry.hitRect))) fail(`S10: missing/mismatched hotspot ${scene.region}:${object.id}`);
      for (let i = 0; i < configured.length; i++) for (let j = i + 1; j < configured.length; j++) {
        const a = configured[i].hitRect, b = configured[j].hitRect;
        if (!a || !b || a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1]) fail(`S10: overlapping hit rectangles ${scene.region}:${configured[i].id}/${configured[j].id}`);
      }
    }
  }
  if (data?.viewports?.length !== 7) fail('seven required landscape viewports must be present');
  return errors;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const path = new URL('../docs/UX03/design-review/HF01.03/landscape-contracts.json', import.meta.url);
  const data = JSON.parse(await readFile(path, 'utf8'));
  const errors = validateContracts(data);
  if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
  else console.log('PASS: 15 runtime-bound UX03 contracts; archive provenance remains explicitly unverified.');
}
