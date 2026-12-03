import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=await fs.readFile(path.join(root,'apps/web/src/components/ux03/ui.tsx'),'utf8');
const registry=JSON.parse(await fs.readFile(path.join(root,'docs/UX03/design-review/HF01.09/component-registry.json'),'utf8'));
const exports=[...source.matchAll(/export function (\w+)/g)].map(m=>m[1]).filter(n=>n!=='ComponentGallery');
function assert(ok,message){if(!ok)throw Error(message)}
function validate(value){const names=value.components.map(x=>x.name);return value.componentCount===44&&names.length===44&&new Set(names).size===44&&names.every(n=>exports.includes(n))&&value.components.every(x=>x.demo.component==='ComponentGallery'&&x.implementation.includes(`#${x.name}`))}
assert(validate(registry),'registry must map 44 unique real exports and demos');
const duplicate={...registry,components:[...registry.components.slice(0,-1),registry.components[0]]};assert(!validate(duplicate),'negative duplicate-entry fixture was accepted');
const missing={...registry,components:registry.components.slice(1)};assert(!validate(missing),'negative missing-entry fixture was accepted');
const badExport={...registry,components:registry.components.map((x,i)=>i?x:{...x,name:'NotExported'})};assert(!validate(badExport),'negative broken-export fixture was accepted');
console.log(JSON.stringify({status:'PASS',components:exports.length,registryEntries:registry.components.length,negativeCases:3}));

