import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateSync } from 'node:zlib';

const root = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(await readFile(join(root, 'character-asset-manifest.json'), 'utf8'));
const ids = new Set(), paths = new Set();
const failures = [];
const paeth = (a,b,c) => { const p=a+b-c, pa=Math.abs(p-a), pb=Math.abs(p-b), pc=Math.abs(p-c); return pa<=pb&&pa<=pc?a:pb<=pc?b:c; };
function alphaStats(bytes, width, height, bitDepth, colorType) {
  if (bitDepth !== 8 || ![4,6].includes(colorType)) return {supported:false};
  const bpp = colorType === 6 ? 4 : 2, stride=width*bpp;
  let offset=8, chunks=[];
  while(offset < bytes.length){const size=bytes.readUInt32BE(offset);const type=bytes.toString('ascii',offset+4,offset+8);if(type==='IDAT')chunks.push(bytes.subarray(offset+8,offset+8+size));offset+=12+size;if(type==='IEND')break;}
  const raw=inflateSync(Buffer.concat(chunks));
  let prev=Buffer.alloc(stride), transparent=0, opaque=0;
  for(let y=0;y<height;y++){
    const start=y*(stride+1), filter=raw[start], row=Buffer.from(raw.subarray(start+1,start+1+stride));
    for(let i=0;i<stride;i++){
      const left=i>=bpp?row[i-bpp]:0, up=prev[i], upperLeft=i>=bpp?prev[i-bpp]:0;
      if(filter===1)row[i]=(row[i]+left)&255;
      else if(filter===2)row[i]=(row[i]+up)&255;
      else if(filter===3)row[i]=(row[i]+Math.floor((left+up)/2))&255;
      else if(filter===4)row[i]=(row[i]+paeth(left,up,upperLeft))&255;
      else if(filter!==0)throw new Error(`Unsupported PNG filter ${filter}`);
    }
    for(let x=0;x<width;x++){const a=row[x*bpp+bpp-1]; if(a===0)transparent++; if(a===255)opaque++;}
    if(y===0 && row[bpp-1]!==0){} // alpha is still evaluated below over all pixels
    prev=row;
  }
  return {supported:true,transparentPixels:transparent,opaquePixels:opaque};
}

for (const c of manifest.characters) {
  if(ids.has(c.id)) failures.push(`duplicate id ${c.id}`); ids.add(c.id);
  if(paths.has(c.path)) failures.push(`duplicate path ${c.path}`); paths.add(c.path);
  if(!/^CH-[A-Z]+\.png$/.test(c.path.split('/').at(-1))) failures.push(`unexpected asset path ${c.path}`);
  const bytes=await readFile(join(root,c.path));
  if(!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) failures.push(`invalid png signature ${c.id}`);
  const width=bytes.readUInt32BE(16), height=bytes.readUInt32BE(20), bitDepth=bytes[24], colorType=bytes[25];
  if(width!==c.width||height!==c.height)failures.push(`dimension mismatch ${c.id}`);
  if(width<512||height<512)failures.push(`below 512px ${c.id}`);
  if(colorType!==6)failures.push(`no RGBA alpha channel ${c.id}`);
  const sha256=createHash('sha256').update(bytes).digest('hex');
  if(sha256!==c.sha256)failures.push(`checksum mismatch ${c.id}`);
  if(c.rightsStatus!=='PENDING_SPECIALIST_REVIEW'||c.visualStatus!=='PENDING_OWNER_AND_PHASE_REVIEW')failures.push(`approval state fabricated/invalid ${c.id}`);
  const stats=alphaStats(bytes,width,height,bitDepth,colorType);
  if(!stats.supported||stats.transparentPixels===0)failures.push(`no decoded transparent pixels ${c.id}`);
  console.log(`${c.id}: ${width}x${height}; ${(bytes.length/1048576).toFixed(2)} MiB; ${stats.transparentPixels.toLocaleString()} transparent pixels; sha256 ${sha256}`);
}
if(manifest.characters.length<8||manifest.characters.length>12)failures.push(`character count ${manifest.characters.length} outside 8-12`);
if(manifest.rightsClearance!=='PENDING_SPECIALIST_REVIEW')failures.push('rights gate must remain pending');
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log(`PASS: ${ids.size} distinct assets; decoded transparent pixels, paths, dimensions, checksums, and review gates valid.`);
