import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = join(root, 'art');
await mkdir(out, { recursive: true });

const cast = [
  { id:'CH-SAO', name:'Bạn Sao', subtitle:'Người bạn đồng hành', color:'#E8BD64', secondary:'#A9C88C', skin:'#FFF3D8', hair:'#173F34', shirt:'#32745B', bag:'#E8BD64', scale:'1.35', note:'Ngôi sao nhỏ có khăn xanh lá; biểu cảm tò mò, không chấm điểm hay phán xét.' },
  { id:'CH-AN', name:'An', subtitle:'Bạn học thích quan sát', color:'#D59B36', secondary:'#32745B', skin:'#B97750', hair:'#202A25', shirt:'#E8BD64', bag:'#D59B36', scale:'1', note:'Học sinh tiểu học, tóc buộc thấp gọn để lộ gương mặt; ba lô vàng đất và áo cổ tròn xanh.' },
  { id:'CH-MINH', name:'Minh', subtitle:'Bạn học thích thử cách mới', color:'#32745B', secondary:'#E8BD64', skin:'#9D6348', hair:'#202A25', shirt:'#4D8870', bag:'#32745B', scale:'1', note:'Học sinh tiểu học, tóc ngắn có lọn nhận diện; áo xanh lá dịu, quần tiện vận động và túi xanh.' },
  { id:'CH-LINH', name:'Linh', subtitle:'Người bạn lớn bình tĩnh', color:'#456C8B', secondary:'#A9C88C', skin:'#C58A65', hair:'#26302E', shirt:'#456C8B', bag:'#456C8B', scale:'1.14', note:'Học sinh khoảng 13 tuổi; tỉ lệ cơ thể dài hơn, sơ mi khoác xanh lam và sổ tay nhận diện.' },
];

function hair(c, view) {
  if (c.id === 'CH-SAO') return '';
  if (c.id === 'CH-AN') return `<path d="M-59 70 Q-70 4 -16 -18 Q35 -33 62 16 L58 87 Q45 62 34 41 Q4 62 -39 48 L-53 94Z" fill="${c.hair}"/><path d="M48 63 Q91 75 79 112 Q68 138 47 126Z" fill="${c.hair}"/><path d="M-46 46 Q-20 24 10 42" fill="none" stroke="#45534B" stroke-width="7" stroke-linecap="round"/>`;
  if (c.id === 'CH-MINH') return `<path d="M-59 70 Q-68 18 -36 -8 L-45 -22 Q-20 -28 -8 -13 L4 -32 L15 -12 Q41 -32 48 -10 L64 2 Q70 31 58 66 L49 49 Q28 61 16 47 Q-4 61 -19 46 Q-38 59 -49 47Z" fill="${c.hair}"/><path d="M-47 8 Q-22 -7 -2 2" fill="none" stroke="#3A4540" stroke-width="6" stroke-linecap="round"/>`;
  return `<path d="M-60 69 Q-69 2 -22 -21 Q31 -40 61 14 Q67 48 57 108 L44 125 L39 58 Q10 71 -40 51 L-52 101Z" fill="${c.hair}"/><path d="M-48 34 Q-12 12 16 33" fill="none" stroke="#424E4A" stroke-width="6" stroke-linecap="round"/>`;
}

function person(c, view) {
  const teen = c.id === 'CH-LINH';
  const faceW = teen ? 49 : 55;
  const headY = teen ? 54 : 64;
  const bodyY = teen ? 174 : 180;
  const scale = Number(c.scale);
  if (c.id === 'CH-SAO') {
    const rotation = view === 'side' ? 'rotate(90)' : view === 'back' ? 'rotate(180)' : view === 'three-quarter' ? 'rotate(-16)' : '';
    const face = view === 'back' ? '' : `<ellipse cx="-17" cy="-6" rx="7" ry="10" fill="#173F34"/><ellipse cx="17" cy="-6" rx="7" ry="10" fill="#173F34"/><path d="M-12 20 Q0 32 13 19" fill="none" stroke="#173F34" stroke-width="5" stroke-linecap="round"/><circle cx="-29" cy="12" r="6" fill="#D9866E"/><circle cx="29" cy="12" r="6" fill="#D9866E"/>`;
    return `<g transform="translate(0 206) scale(${scale}) ${rotation}"><path d="M0-120 L24-39 L109-35 L44 16 L67 99 L0 51 L-67 99 L-44 16 L-109-35 L-24-39Z" fill="#E8BD64" stroke="#173F34" stroke-width="8" stroke-linejoin="round"/><path d="M-1-104 L19-37 L82-33 L33 6 L49 68 L0 32 L-49 68 L-33 6 L-82-33 L-19-37Z" fill="#F1D58E" opacity=".55"/>${face}<path d="M-57 85 Q-80 116 -41 127 L39 127 Q76 114 54 84 L32 71 L-34 71Z" fill="#32745B" stroke="#173F34" stroke-width="7"/><path d="M-40 102 Q0 120 40 102" fill="none" stroke="#A9C88C" stroke-width="8" stroke-linecap="round"/></g>`;
  }
  const flip = view === 'back' ? 'translate(0 0)' : '';
  const headScale = view === 'side' ? 'scale(.70 1)' : view === 'three-quarter' ? 'scale(.88 1)' : '';
  const bodyFill = c.shirt;
  const frontFacing = view !== 'back';
  const oneEye = view === 'side';
  const eyeMarkup = view === 'back' ? '' : frontFacing ? `<ellipse cx="${oneEye ? 16 : -20}" cy="${headY+7}" rx="7" ry="9" fill="#26302E"/>${!oneEye ? `<ellipse cx="20" cy="${headY+7}" rx="7" ry="9" fill="#26302E"/>` : ''}<circle cx="${oneEye ? 18 : -18}" cy="${headY+3}" r="2.5" fill="white"/>${!oneEye ? '<circle cx="22" cy="' + (headY+3) + '" r="2.5" fill="white"/>' : ''}<path d="M-8 ${headY+38} Q7 ${headY+49} 23 ${headY+37}" fill="none" stroke="#713F34" stroke-width="4" stroke-linecap="round"/>` : `<path d="M-29 ${headY+8} Q-20 ${headY+3} -12 ${headY+8} M12 ${headY+8} Q20 ${headY+3} 29 ${headY+8}" fill="none" stroke="#26302E" stroke-width="5" stroke-linecap="round"/>`;
  const pack = view === 'back' ? `<path d="M-42 ${bodyY+1} Q0 ${bodyY-16} 42 ${bodyY+1} L48 ${bodyY+111} Q0 ${bodyY+137} -48 ${bodyY+111}Z" fill="${c.bag}" stroke="#173F34" stroke-width="7"/><path d="M-21 ${bodyY+74} Q0 ${bodyY+62} 21 ${bodyY+74} L20 ${bodyY+102} Q0 ${bodyY+112} -20 ${bodyY+102}Z" fill="#FFF3D8" opacity=".75"/>` : `<path d="M-39 ${bodyY+8} Q-29 ${bodyY+2} -20 ${bodyY+14} L-8 ${bodyY+72} M39 ${bodyY+8} Q29 ${bodyY+2} 20 ${bodyY+14} L8 ${bodyY+72}" fill="none" stroke="${c.bag}" stroke-width="11" stroke-linecap="round"/>`;
  const shorts = teen ? `<path d="M-38 ${bodyY+126} L-4 ${bodyY+127} L-9 ${bodyY+224} L-48 ${bodyY+224}Z M4 ${bodyY+127} L38 ${bodyY+126} L49 ${bodyY+224} L9 ${bodyY+224}Z" fill="#435343" stroke="#173F34" stroke-width="6"/>` : `<path d="M-39 ${bodyY+116} L-5 ${bodyY+117} L-10 ${bodyY+203} L-50 ${bodyY+203}Z M5 ${bodyY+117} L39 ${bodyY+116} L50 ${bodyY+203} L10 ${bodyY+203}Z" fill="#4B5A4C" stroke="#173F34" stroke-width="6"/>`;
  const legY = teen ? bodyY+218 : bodyY+198;
  const head = `<g transform="${headScale}"><path d="M-55 ${headY+1} Q-54 ${headY-51} 0 ${headY-52} Q55 ${headY-51} 55 ${headY+3} L48 ${headY+40} Q30 ${headY+78} 0 ${headY+84} Q-34 ${headY+76} -48 ${headY+38}Z" fill="${c.skin}" stroke="#173F34" stroke-width="6"/><ellipse cx="-57" cy="${headY+18}" rx="10" ry="16" fill="${c.skin}" stroke="#173F34" stroke-width="5"/><ellipse cx="57" cy="${headY+18}" rx="10" ry="16" fill="${c.skin}" stroke="#173F34" stroke-width="5"/>${hair(c,view)}${eyeMarkup}<path d="M-34 ${headY+29} Q-26 ${headY+35} -19 ${headY+30} M25 ${headY+30} Q32 ${headY+35} 38 ${headY+29}" fill="none" stroke="#D9866E" stroke-width="5" stroke-linecap="round"/></g>`;
  const badge = view === 'back' ? '' : c.id === 'CH-LINH' ? `<path d="M30 ${bodyY+36} L74 ${bodyY+54} L70 ${bodyY+154}" fill="none" stroke="#E8BD64" stroke-width="8"/><rect x="40" y="${bodyY+112}" width="62" height="82" rx="8" fill="#E8BD64" stroke="#173F34" stroke-width="5"/><path d="M51 ${bodyY+128} H91 M51 ${bodyY+140} H85" stroke="#456C8B" stroke-width="5"/>` : `<path d="M-6 ${bodyY+38} L0 ${bodyY+29} L6 ${bodyY+38} L16 ${bodyY+40} L8 ${bodyY+48} L10 ${bodyY+59} L0 ${bodyY+54} L-10 ${bodyY+59} L-8 ${bodyY+48} L-16 ${bodyY+40}Z" fill="${c.secondary}"/>`;
  const arm = view === 'side' ? `<path d="M-31 ${bodyY+38} Q-62 ${bodyY+83} -38 ${bodyY+130}" fill="none" stroke="${c.skin}" stroke-width="22" stroke-linecap="round"/>` : `<path d="M-43 ${bodyY+31} Q-75 ${bodyY+71} -67 ${bodyY+125} M43 ${bodyY+31} Q75 ${bodyY+71} 67 ${bodyY+125}" fill="none" stroke="${c.skin}" stroke-width="22" stroke-linecap="round"/>`;
  const arms = view === 'back' ? '' : arm;
  const viewSkew = view === 'three-quarter' ? 'translate(8 0) skewX(-5)' : flip;
  const height = teen ? 'translate(0 465) scale(1.14) translate(0 -465)' : '';
  return `<g transform="${height}"><g transform="${viewSkew}"><g transform="translate(0 0)"><path d="M-42 ${legY} L-12 ${legY} L-14 465 L-38 465Z M12 ${legY} L42 ${legY} L38 465 L14 465Z" fill="#B97750" stroke="#173F34" stroke-width="5"/><path d="M-46 464 Q-30 451 -10 465 L-4 482 L-52 482Z M10 465 Q30 451 46 464 L52 482 L4 482Z" fill="#FFF3D8" stroke="#173F34" stroke-width="5"/><path d="M-39 ${bodyY+4} Q0 ${bodyY-19} 39 ${bodyY+4} L42 ${legY} Q0 ${legY+14} -42 ${legY}Z" fill="${bodyFill}" stroke="#173F34" stroke-width="7"/>${pack}${arms}<path d="M-12 ${bodyY-2} L0 ${bodyY+14} L12 ${bodyY-2}" fill="none" stroke="#FFF3D8" stroke-width="5"/><path d="M-37 ${bodyY+94} H37" stroke="#173F34" stroke-width="4" opacity=".35"/>${badge}${shorts}${head}</g></g></g>`;
}

function characterSvg(c) {
  const views = [['FRONT','front'],['3/4','three-quarter'],['SIDE','side'],['BACK','back']];
  const centers = [230,590,950,1310];
  const drawing = views.map(([label,key],i)=>`<g transform="translate(${centers[i]} 124) scale(.82)">${person(c,key)}<text y="522" text-anchor="middle" class="view">${label}</text><path d="M-94 537 H94" stroke="#B9C5B3" stroke-width="2"/></g>`).join('');
  const isStar = c.id === 'CH-SAO';
  const roleBadge = isStar ? 'COMPANION / SCALE 1.35' : c.id === 'CH-LINH' ? 'SECONDARY / SCALE 1.14' : 'PRIMARY / SCALE 1.00';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1540" height="800" viewBox="0 0 1540 800" role="img" aria-labelledby="title desc"><title id="title">${c.id} — ${c.name} turnaround</title><desc id="desc">Original internal review design sheet for ${c.name}, showing front, three-quarter, side, and back views in a shared storybook vector style.</desc><defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#DDE4D7" stroke-width="1"/></pattern></defs><style>text{font-family:Arial,sans-serif;fill:#173F34}.title{font-size:38px;font-weight:700}.sub{font-size:17px;fill:#365B46}.view{font-size:15px;font-weight:bold;letter-spacing:2px}.note{font-size:15px;fill:#365B46}.token{font-size:13px;font-weight:bold}.badge{fill:#FFF3D8}</style><rect width="1540" height="800" rx="30" fill="#FFF3D8"/><rect x="18" y="18" width="1504" height="764" rx="22" fill="url(#grid)" stroke="#173F34" stroke-width="3"/><text x="56" y="76" class="title">${c.name}</text><text x="58" y="108" class="sub">${c.subtitle} · ${c.id}</text><rect x="1192" y="42" width="270" height="40" rx="20" fill="#173F34"/><text x="1327" y="68" text-anchor="middle" class="token badge">${roleBadge}</text><path d="M58 132H1480" stroke="#B9C5B3" stroke-width="2"/>${drawing}<text x="58" y="620" class="note">${c.note}</text><text x="58" y="665" class="token">FORM: ${isStar ? '5-point companion silhouette' : 'shared child/teen anatomy guide'}  ·  PALETTE: ${c.color} / ${c.secondary}</text><text x="58" y="710" class="note">Design candidate for adult review · no runtime import · proportions shown are production reference, not rigged animation</text><rect x="1430" y="678" width="38" height="38" rx="10" fill="${c.color}" stroke="#173F34" stroke-width="3"/><rect x="1377" y="678" width="38" height="38" rx="10" fill="${c.secondary}" stroke="#173F34" stroke-width="3"/><rect x="1324" y="678" width="38" height="38" rx="10" fill="${c.skin}" stroke="#173F34" stroke-width="3"/></svg>`;
}

for (const c of cast) await writeFile(join(out, `${c.id.toLowerCase()}-turnaround.svg`), characterSvg(c));

const previews = (await Promise.all(cast.map(async c => `<article class="card"><div class="sheet"><img src="art/${c.id.toLowerCase()}-turnaround.svg" alt="Bốn góc nhìn turnaround của ${c.name}: phía trước, góc ba phần tư, nghiêng bên và phía sau." loading="lazy"></div><div class="copy"><p class="eyebrow">${c.id} · ${c.subtitle}</p><h2>${c.name}</h2><p>${c.note}</p><ul><li>Thân thiện, dễ đọc ở kích thước nhỏ</li><li>Màu trang phục gắn với hệ màu brand HF01.05</li><li>Biểu cảm không xấu hổ, đe doạ hay chấm điểm trẻ</li></ul></div></article>`))).join('');
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HF02.01 · Character Bible · Review nội bộ</title><style>:root{color-scheme:light;--forest:#173F34;--paper:#FFF3D8;--river:#32745B;--muted:#365B46;--leaf:#A9C88C;--sun:#E8BD64}*{box-sizing:border-box}body{margin:0;background:#e8ede3;color:var(--forest);font:17px/1.55 Arial,sans-serif}header{background:var(--forest);color:var(--paper);padding:clamp(24px,5vw,64px);border-bottom:8px solid var(--sun)}header p{max-width:850px}h1{font-size:clamp(2rem,4vw,3.2rem);line-height:1.1;margin:0 0 12px}main{max-width:1400px;margin:32px auto;padding:0 20px}.notice{padding:16px 20px;background:#fff;border:2px solid var(--river);border-radius:12px;margin-bottom:24px}.card{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(260px,.8fr);gap:22px;background:white;border-radius:18px;padding:18px;margin:22px 0;box-shadow:0 8px 22px #173f3415}.sheet{min-width:0}.sheet img{display:block;width:100%;height:auto;border-radius:10px}.copy{padding:8px 8px 8px 0}.eyebrow{color:var(--river);font-weight:700;font-size:.84rem;letter-spacing:.04em;text-transform:uppercase}h2{font-size:2rem;margin:0}footer{max-width:1400px;margin:36px auto;padding:24px;color:var(--muted);border-top:1px solid #aab9a8}@media(max-width:900px){.card{grid-template-columns:1fr}.copy{padding:0 8px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}</style></head><body><header><h1>Character Bible · HF02.01</h1><p>Ứng viên thiết kế nhân vật nguyên bản cho Em An Toàn. Đây là bản xem xét dành cho người lớn trong nhóm dự án; chưa được phê duyệt làm học liệu hay đưa vào trải nghiệm trẻ em.</p></header><main><section class="notice"><strong>Trạng thái:</strong> REVIEW-ONLY · Visual freeze, cultural suitability, child-safety and asset-rights decisions remain pending. Existing HF02 preview sprites are documented as inherited references; they are not silently replaced here.</section>${previews}</main><footer>Source SVG sheets are review artifacts. Do not copy into app routes or public bundles until required approvals and downstream production tasks are complete.</footer></body></html>`;
await writeFile(join(root, 'showcase.html'), html);
const roster = {
  schemaVersion:1,
  taskId:'EAT-UX03-HF02.01',
  reviewOnly:true,
  publicRuntimeImport:false,
  style:{name:'Mekong storybook vector candidate',outline:'#173F34',paper:'#FFF3D8',forest:'#173F34',river:'#32745B',sunshine:'#E8BD64',leaf:'#A9C88C',note:'HF01.05 brand palette reused as design guidance; HF01.10 owner freeze remains pending.'},
  characters:cast.map(c=>({id:c.id,name:c.name,role:c.subtitle,ageBand:c.id==='CH-LINH'?'approx-13':c.id==='CH-SAO'?'non-human-companion':'primary-school-age',asset:`art/${c.id.toLowerCase()}-turnaround.svg`,viewCount:4,views:['front','three-quarter','side','back'],dimensions:{width:1540,height:800},creationMethod:'Original hand-authored SVG vector geometry and styling generated for this task; no third-party character art imported.',provenance:'New design candidate; not a derivative of the inherited WebP artwork.',designNotes:c.note,rightsStatus:'PENDING_SPECIALIST_REVIEW',visualApproval:'PENDING_OWNER_AND_PHASE_REVIEW'})),
  inheritedReferences:['apps/web/public/ux02-art/characters/an.webp','apps/web/public/ux02-art/characters/minh.webp','apps/web/public/ux02-art/characters/linh.webp','apps/web/public/ux02-art/characters/star.webp'],
  releaseStatus:'REVIEW_ONLY_NOT_FOR_CHILD_FACING_ROUTES'
};
await writeFile(join(root,'character-roster.json'), JSON.stringify(roster,null,2)+'\n');
