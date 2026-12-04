import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=await fs.readFile(path.join(root,'apps/web/src/components/ux03/ui.tsx'),'utf8');
const experience=await fs.readFile(path.join(root,'apps/web/src/components/ux03/experience.tsx'),'utf8');
const registry=JSON.parse(await fs.readFile(path.join(root,'docs/UX03/design-review/HF01.09/component-registry.json'),'utf8'));
const names=[...source.matchAll(/export function (\w+)/g)].map(m=>m[1]).filter(n=>n!=='ComponentGallery');
const interactive=new Set(['ActionButton','IconButton','BackControl','TextLink','ToggleControl','ChoiceTile','GameHUD','GradeSelector','CompactMenu','SceneNavigation','LandmarkSign','ObjectHotspot','AccessibleObjectList','VoiceControl','GameSelector','Playfield','MatchTile','RouteNode','RecallCard','RegionFilter','SettingsRow','ConfirmationDialog']);
const runtime=new Set(['AccessibleObjectList','ActionButton','BackControl','CompanionBadge','ContextTitle','ConfirmationDialog','DialoguePanel','GameHUD','GradeSelector','LandmarkSign','ObjectHotspot','PageIndicator','SceneNavigation','SettingsRow','VoiceControl']);
const kebab=name=>({ToggleControl:'toggle',GameHUD:'game-hud'}[name]??name.replace(/[A-Z]/g,m=>`-${m.toLowerCase()}`).replace(/^-/, ''));
const implementation=(name)=>source.match(new RegExp(`export function ${name}\\([\\s\\S]*?(?=\\nexport function |\\nconst choiceFixture)`))?.[0]||'';
function assert(ok,message){if(!ok)throw Error(message)}
function valid(value){const entries=value.components||[],entryNames=entries.map(x=>x.name);return value.schemaVersion===2&&value.componentCount===44&&entries.length===44&&new Set(entryNames).size===44&&entryNames.every(n=>names.includes(n))&&entries.every(x=>typeof x.purpose==='string'&&x.purpose.length>45&&!/presentation primitive for the UX03|generic|Name demo/i.test(x.purpose)&&typeof x.props==='string'&&x.props.length>=12&&Array.isArray(x.usageScreens)&&x.usageScreens.length>0&&typeof x.semantics==='string'&&x.demo.component==='ComponentGallery'&&typeof x.demo.fixture==='string'&&x.demo.fixture.length>1&&!/\bdemo\b/i.test(x.demo.fixture)&&x.demo.interaction===(interactive.has(x.name)?'working controlled action; keyboard Enter/Space; state assertion in ux03-component-gallery.spec.ts':'rendered semantic specimen; no pretend action')&&x.runtime===(runtime.has(x.name)?'integrated':'review-reference')&&x.minimumTargetCssPx===(interactive.has(x.name)?44:null)&&implementation(x.name).includes(`ux03-${kebab(x.name)}`))&&value.integratedRuntimeCount===runtime.size&&value.interactiveGalleryCount===interactive.size&&![...runtime].some(n=>!experience.includes(n))&&!source.includes('const box=')&&!source.includes('presentation primitive for the UX03')&&!source.includes('Name demo')}
assert(valid(registry),'registry must document 44 meaningful semantic exports, runtime integrations and working interactive examples');
const duplicate={...registry,components:[...registry.components.slice(0,-1),registry.components[0]]};assert(!valid(duplicate),'negative duplicate-entry fixture was accepted');
const missing={...registry,components:registry.components.slice(1)};assert(!valid(missing),'negative missing-entry fixture was accepted');
const badExport={...registry,components:registry.components.map((x,i)=>i?x:{...x,name:'NotExported'})};assert(!valid(badExport),'negative broken-export fixture was accepted');
const generic={...registry,components:registry.components.map((x,i)=>i?x:{...x,purpose:'Reusable generic presentation primitive for the UX03 interface.'})};assert(!valid(generic),'negative generic-purpose fixture was accepted');
const fakeDemo={...registry,components:registry.components.map((x,i)=>i?x:{...x,demo:{...x.demo,fixture:'ActionButton demo'}})};assert(!valid(fakeDemo),'negative name-only demo fixture was accepted');
console.log(JSON.stringify({status:'PASS',meaningfulComponents:names.length,integratedRuntimeCount:runtime.size,interactiveGalleryCount:interactive.size,registryEntries:registry.components.length,negativeCases:5}));
