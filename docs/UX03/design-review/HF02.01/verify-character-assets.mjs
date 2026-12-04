import { readFile, writeFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../../../..');
const roster = JSON.parse(await readFile(join(here, 'character-roster.json'), 'utf8'));
const digest = data => createHash('sha256').update(data).digest('hex');
function webpDimensions(b) {
  if (b.toString('ascii',0,4)!=='RIFF' || b.toString('ascii',8,12)!=='WEBP') throw new Error('invalid WebP signature');
  const kind=b.toString('ascii',12,16);
  if(kind==='VP8X') return {width:1+b.readUIntLE(24,3),height:1+b.readUIntLE(27,3)};
  if(kind==='VP8L' && b[20]===0x2f) return {width:1+(((b[22]&0x3f)<<8)|b[21]),height:1+(((b[24]&0x0f)<<10)|(b[23]<<2)|((b[22]&0xc0)>>6))};
  if(kind==='VP8 ' && b[23]===0x9d && b[24]===0x01 && b[25]===0x2a) return {width:b.readUInt16LE(26)&0x3fff,height:b.readUInt16LE(28)&0x3fff};
  throw new Error(`unsupported WebP bitstream ${kind}`);
}
const checks=[];
function assert(ok, name, detail='') { checks.push({name, result:ok?'PASS':'FAIL', detail}); if(!ok) throw new Error(`${name}: ${detail}`); }
assert(roster.taskId==='EAT-UX03-HF02.01' && roster.reviewOnly && roster.publicRuntimeImport===false,'review-only roster flags');
assert(roster.characters.length===4,'four-character roster',String(roster.characters.length));
assert(new Set(roster.characters.map(c=>c.id)).size===roster.characters.length,'unique character identifiers');
const newAssets=[];
for(const c of roster.characters){
  const file=resolve(here,c.asset);
  assert(file.startsWith(resolve(here,'art')+'\\')||file.startsWith(resolve(here,'art')+'/'),'asset confined to internal art folder',c.asset);
  const bytes=await readFile(file); const xml=bytes.toString('utf8');
  assert(xml.includes('<svg') && xml.includes('xmlns="http://www.w3.org/2000/svg"'),'valid standalone SVG',c.id);
  assert(xml.includes(`viewBox="0 0 ${c.dimensions.width} ${c.dimensions.height}"`),'viewBox matches roster',c.id);
  assert(xml.includes(`id="title"`) && xml.includes('aria-labelledby="title desc"'),'accessible SVG title and description',c.id);
  for(const view of c.views) assert(xml.includes(view==='three-quarter'?'3/4':view.toUpperCase()),`turnaround view ${c.id}/${view}`);
  newAssets.push({id:c.id,path:c.asset,bytes:bytes.length,dimensions:c.dimensions,sha256:digest(bytes),creationMethod:c.creationMethod,rightsStatus:c.rightsStatus});
}
const inherited=[];
for(const path of roster.inheritedReferences){
  const file=resolve(repo,path); const bytes=await readFile(file); const info=await stat(file); const dimensions=webpDimensions(bytes);
  assert(info.size===bytes.length,'reference byte length',path);
  assert(dimensions.width>0&&dimensions.height>0,'reference dimensions',`${path}: ${dimensions.width}x${dimensions.height}`);
  inherited.push({path,bytes:bytes.length,dimensions,sha256:digest(bytes),role:'inherited-reference-only',rightsStatus:'PENDING_SPECIALIST_REVIEW'});
}
const html=await readFile(join(here,'showcase.html'),'utf8');
assert(html.includes('REVIEW-ONLY')&&html.includes('noindex,nofollow'),'showcase clearly internal');
assert(roster.characters.every(c=>!html.includes('/ux03/')&&!html.includes('/api/')),'no public route import indicators');
const manifest={schemaVersion:1,taskId:'EAT-UX03-HF02.01',generatedBy:'verify-character-assets.mjs',reviewOnly:true,newAssets,inheritedReferences:inherited,summary:{newOriginalSheets:newAssets.length,inheritedReferences:inherited.length,approvedRights:0,checks:checks.length,failures:0},checks};
await writeFile(join(here,'character-asset-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(`HF02.01 asset validation PASS — ${newAssets.length} original sheets, ${inherited.length} inherited references, ${checks.length} assertions.`);
