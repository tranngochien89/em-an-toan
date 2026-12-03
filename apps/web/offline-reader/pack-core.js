/** Integrity/expiry checks; HTTPS and maintainer release evidence are separate trust boundaries. */
export const MAX_PACK_BYTES=2*1024*1024;
export const PACK_TTL=7*24*60*60*1000;
const exact=(value,keys)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===keys.length&&keys.every(k=>Object.hasOwn(value,k));
const need=(ok,msg)=>{if(!ok)throw new Error(msg)};
const hex=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
function stamp(value){need(typeof value==='string','Invalid timestamp');const ms=Date.parse(value);need(Number.isFinite(ms)&&new Date(ms).toISOString()===value,'Invalid timestamp');return ms}
export function validateManifest(m,now=Date.now()){
 need(exact(m,['schemaVersion','issuedAt','expiresAt','sha256','bytes','scenarioCount','excludedCount'])&&m.schemaVersion===1,'Invalid manifest');
 const issued=stamp(m.issuedAt),expires=stamp(m.expiresAt);
 need(Number.isFinite(now)&&expires>issued&&expires-issued<=PACK_TTL&&issued<=now+300000&&now<expires,'Expired or invalid pack time');
 need(hex(m.sha256)&&Number.isSafeInteger(m.bytes)&&m.bytes>0&&m.bytes<=MAX_PACK_BYTES,'Invalid size/hash');
 need(Number.isSafeInteger(m.scenarioCount)&&m.scenarioCount>=0&&m.scenarioCount<=1000&&Number.isSafeInteger(m.excludedCount)&&m.excludedCount>=0&&m.excludedCount<=1000,'Invalid counts');
 return m;
}
export async function verifyPack(text,m,parseScenario,now=Date.now()){
 validateManifest(m,now);need(typeof text==='string','Invalid catalog');
 const bytes=new TextEncoder().encode(text);need(bytes.length===m.bytes,'Pack length mismatch');
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
 need(digest===m.sha256,'Pack integrity mismatch');
 const catalog=JSON.parse(text);need(exact(catalog,['schemaVersion','scenarios'])&&catalog.schemaVersion===1&&Array.isArray(catalog.scenarios)&&catalog.scenarios.length===m.scenarioCount,'Invalid catalog');
 const ids=new Set();
 for(const raw of catalog.scenarios){const s=parseScenario(raw);need(s.status==='published'&&s.gameKind==='G01'&&!ids.has(s.id),'Unpublished, unsupported or duplicate lesson');ids.add(s.id)}
 return catalog;
}
export function sameManifest(a,b){return ['schemaVersion','issuedAt','expiresAt','sha256','bytes','scenarioCount','excludedCount'].every(k=>a?.[k]===b?.[k])}
