import type {Item} from '@eat/game-engine';

/** Original editable vector artwork, decorative, neutral rehearsal only. */
export function ObjectArt({id}:{id:string}){
 const line={stroke:'#263B52',strokeWidth:3,strokeLinecap:'round' as const,strokeLinejoin:'round' as const};
 return <svg className="object-art" viewBox="0 0 88 88" aria-hidden="true" focusable="false">
 {id==='book'||id==='middle'?<><ellipse cx="44" cy="75" rx="32" ry="6" fill="#2c526820"/><path d="M9 23q19-7 35 3 16-10 35-3v43q-19-7-35 4-16-11-35-4Z" fill="#478c78" {...line}/><path d="M13 18q18-4 31 6 13-10 31-6v42q-18-4-31 6-13-10-31-6Z" fill="#fff3d1" {...line}/><path d="M44 24v42M20 31h15m-15 10h15m18-10h15m-15 10h15" fill="none" {...line}/></>:null}
 {id==='begin'&&<><ellipse cx="44" cy="75" rx="32" ry="6" fill="#2c526820"/><path d="M12 48 43 24 75 38 75 68 43 77 12 69Z" fill="#78b69f" {...line}/><path d="M15 47 43 12 72 32 72 59 43 68 15 60Z" fill="#fff1cf" {...line}/><path d="M43 12v56M23 43l13-15m14-1 14 8M50 37l14 8" fill="none" {...line}/><path d="M12 69 43 77 75 68" fill="none" {...line}/></>}
 {id==='end'&&<><ellipse cx="44" cy="75" rx="32" ry="6" fill="#2c526820"/><rect x="14" y="13" width="60" height="60" rx="6" fill="#e0ad62" {...line}/><path d="M19 63h49v8H19" fill="#fff0ce" {...line}/><path d="M25 15v48M53 16v19l6-4 6 4V16" fill="#e6a39e" {...line}/><path d="M35 32h15m-15 10h24" fill="none" {...line}/></>}
 {id==='bookmark'&&<><rect x="16" y="16" width="56" height="58" rx="6" fill="#f3e5bc" {...line}/><path d="M24 22h39M24 34h28M24 46h24M24 58h36" fill="none" {...line}/><path d="M50 8h16v42l-8-7-8 7Z" fill="#e59b8f" {...line}/></>}
 {id==='lamp'&&<><ellipse cx="44" cy="77" rx="30" ry="5" fill="#2c526820"/><path d="M44 45v26M23 72h42" fill="none" {...line} strokeWidth="5"/><path d="M27 15h34l15 33H12Z" fill="#f9d06e" {...line}/><path d="M29 51 18 68m41-17 11 17" stroke="#f4bc49" strokeWidth="3" strokeLinecap="round"/></>}
 {id==='ball'&&<><circle cx="44" cy="44" r="32" fill="#f3c98c" {...line}/><path d="M13 44h62M44 12q-22 32 0 64M44 12q22 32 0 64" fill="none" {...line}/></>}
 {id==='kite'&&<><path d="M44 8 76 39 44 67 12 39Z" fill="#e6a2a0" {...line}/><path d="M44 8v59M12 39h64M44 67q-12 7 1 10t0 9" fill="none" {...line}/><path d="M44 8 76 39H44Z" fill="#f6d27f"/><path d="M44 39H12l32 28Z" fill="#9bd6be"/></>}
 {(id==='leaf'||id==='foliage')&&<><path d="M11 68Q6 18 76 12q-1 60-49 57Z" fill="#86cda4" {...line}/><path d="M13 77 65 26M34 57l-7-20m20 8 19 1" fill="none" {...line}/></>}
 {(id==='flower'||id==='bloom'||id==='sunflower')&&<><path d="M44 42v37m0-14q-12-11-23-7m23 7q12-11 23-7" fill="none" {...line} stroke="#42886c" strokeWidth="5"/>{Array.from({length:8},(_,i)=><ellipse key={i} cx="44" cy="17" rx="10" ry="15" transform={'rotate('+(i*45)+' 44 36)'} fill={id==='sunflower'?'#f4c75a':'#f8e5a8'} stroke="#c59148" strokeWidth="1.6"/>)}<circle cx="44" cy="36" r="12" fill="#bc854d" {...line}/></>}
 {(id==='fruit'||id==='orange')&&<><circle cx="44" cy="48" r="29" fill="#efb25e" {...line}/><path d="M44 19q-3-12 7-16M48 16q16-14 28 0-15 10-28 0Z" fill="#84b995" {...line}/><circle cx="31" cy="39" r="3" fill="#fce5b7"/><circle cx="51" cy="53" r="2" fill="#d79951"/></>}
 {id==='apple'&&<><path d="M44 29q-25-16-34 9-8 23 16 39 10 7 18-2 8 9 18 2 24-16 16-39-9-25-34-9Z" fill="#e7a4a0" {...line}/><path d="M44 30q-2-12 5-20M49 18q12-10 23-3-7 12-23 3Z" fill="#82b79d" {...line}/></>}
 {id==='cloud'&&<path d="M14 60q-18-10-6-27 7-10 19-9 6-15 22-15 14 0 19 15 18 0 19 18 0 18-18 18Z" fill="#d5e8f6" {...line}/>}
 </svg>
}

export function LibraryBackdrop({chapter='start'}:{chapter?:string}){
 const desk=chapter==='desk';
 return <svg className="library-backdrop" viewBox="0 0 720 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
 <rect width="720" height="350" fill="#f8edd4"/>
 <path d="M0 260H720V350H0Z" fill="#d9ba90"/><path d="M0 300H720M120 260l-40 90m190-90-20 90m200-90 20 90m130-90 40 90" fill="none" stroke="#b99c7d" strokeWidth="2" opacity=".5"/>
 <rect x="268" y="26" width="183" height="157" rx="10" fill="#c5e9f6" stroke="#a1b9ba" strokeWidth="7"/>
 <circle cx="402" cy="67" r="24" fill="#ffe7a0"/><path d="M276 144q57-58 110-2 28-25 57-14v47H276Z" fill="#9ccca6"/>
 <path d="M360 26v157M268 105h183" stroke="#fff7e6" strokeWidth="7"/>
 {[{x:26,w:188},{x:506,w:188}].map(({x,w},i)=><g key={x}><rect x={x} y="25" width={w} height="229" rx="9" fill="#ad8264"/><rect x={x+10} y="38" width={w-20} height="199" rx="4" fill="#775c51"/>{[0,1,2].map(row=><g key={row}>{Array.from({length:9},(_,n)=><rect key={n} x={x+17+n*17} y={48+row*63+(n%3)*6} width="13" height={46-(n%3)*6} rx="2" fill={['#b3d7a9','#e5b97f','#aacbe3','#e2a8a1','#f3dc9c'][(n+row+i)%5]}/>)}<rect x={x+6} y={94+row*63} width={w-12} height="8" rx="3" fill="#d6ae85"/></g>)}</g>)}
 <ellipse cx="360" cy="317" rx="170" ry="19" fill="#8c6f5920"/>
 {desk?<g><rect x="268" y="197" width="182" height="72" rx="9" fill="#c79b75" stroke="#8b6e59" strokeWidth="3"/><rect x="251" y="185" width="216" height="16" rx="5" fill="#e8c597"/><circle cx="361" cy="132" r="25" fill="#f1c4a1"/><path d="M322 185q0-35 39-35t39 35" fill="#659f90"/><path d="M337 130q0-39 26-30 25 0 22 31" fill="#534b49"/></g>:<g><rect x="224" y="211" width="272" height="18" rx="6" fill="#ad8162"/><rect x="241" y="228" width="13" height="76" rx="3" fill="#916e56"/><rect x="466" y="228" width="13" height="76" rx="3" fill="#916e56"/><ellipse cx="360" cy="310" rx="112" ry="13" fill="#94b6ac"/></g>}
 <path d="M353 189h14l-3 16h-8Z" fill="#b6d8a5"/>
 </svg>
}

export function HuntScene({items,selected,disabled,onPick,storybook=false}:{items:Item[];selected:string[];disabled:boolean;onPick:(id:string)=>void;storybook?:boolean}){
 return <div className="hunt-scene" data-storybook={storybook} role="group" aria-label="Vật trong thư viện"><LibraryBackdrop/>{storybook&&<div className="ux-hunt-desk" aria-hidden="true"/>}
 {items.map((item,index)=><button key={item.id} className={'hunt-object hunt-pos-'+index} aria-label={item.label} aria-pressed={selected.includes(item.id)} disabled={disabled} onClick={()=>onPick(item.id)}><ObjectArt id={item.id}/><span>{item.label}</span>{selected.includes(item.id)&&<b aria-hidden="true">✓</b>}</button>)}
 </div>
}

export const routeLabels:Record<string,string>={gate:'Cổng',flowers:'Vườn hoa',fountain:'Đài phun nước',apple:'Cây táo',star:'Ngôi sao'};
const positions:Record<string,readonly [number,number]>={gate:[15,51],flowers:[48,19],fountain:[48,51],apple:[48,83],star:[85,51]};
export function RouteStage({path,next,crossLinks=false,disabled,onPick,storybook=false}:{path:readonly string[];next:readonly string[];crossLinks?:boolean;disabled:boolean;onPick:(id:string)=>void;storybook?:boolean}){
 const branch=path[1];
 return <div className="route-stage" data-storybook={storybook} role="group" aria-label="Bản đồ tưởng tượng">
 <svg viewBox="0 0 600 330" preserveAspectRatio="none" aria-hidden="true" focusable="false">
 <rect width="600" height="330" rx="20" fill="#dcebd5"/><path d="M0 0h600v65Q420 90 310 25 150 85 0 42Z" fill="#bad8b7"/><path d="M0 283q180-53 330 4 130-28 270 0v43H0Z" fill="#b4d6b8"/>
 {[63,137,468,541].map((x,i)=><g key={x}><circle cx={x} cy={i%2?46:286} r="22" fill="#87bb9a"/><circle cx={x-12} cy={i%2?55:294} r="13" fill="#a4cda1"/></g>)}
 {['flowers','fountain','apple'].map(n=>{const [x,y]=positions[n]!;return <g key={n}><path d={'M90 168 Q180 '+(y*3.3)+' '+(x*6)+' '+(y*3.3)+' Q410 '+(y*3.3)+' 510 168'} fill="none" stroke="#f9f1d5" strokeWidth="19" strokeLinecap="round"/><path d={'M90 168 Q180 '+(y*3.3)+' '+(x*6)+' '+(y*3.3)+' Q410 '+(y*3.3)+' 510 168'} fill="none" stroke={branch===n?'#236f8d':'#b5a17d'} strokeWidth={branch===n?6:2} strokeDasharray={branch===n?'none':'7 7'} strokeLinecap="round"/></g>})}
 {crossLinks&&<><path d="M288 63 Q398 169 288 274 M288 168 Q360 220 288 274" fill="none" stroke="#fff6da" strokeWidth="15" strokeLinecap="round"/><path d="M288 63 Q398 169 288 274" fill="none" stroke={path.includes('flowers')&&path.includes('apple')?'#236f8d':'#b5a17d'} strokeWidth="4" strokeDasharray="7 5"/><path d="M288 168 Q360 220 288 274" fill="none" stroke={path.includes('fountain')&&path.includes('apple')?'#236f8d':'#b5a17d'} strokeWidth="4" strokeDasharray="7 5"/></>}
 </svg>
 {Object.entries(positions).map(([id,[x,y]])=><button key={id} className="route-node" style={{left:x+'%',top:y+'%'}} aria-label={routeLabels[id]} aria-pressed={path.includes(id)} disabled={disabled||!next.includes(id)} onClick={()=>onPick(id)}>{storybook?<RouteLandmark id={id}/>:<span aria-hidden="true">{id==='gate'?'⌂':id==='flowers'?'✿':id==='fountain'?'≈':id==='apple'?'●':'✦'}</span>}<strong>{routeLabels[id]}</strong>{path.includes(id)&&<b aria-hidden="true">✓</b>}</button>)}
 </div>
}

function RouteLandmark({id}:{id:string}){
 if(id==='flowers'||id==='apple')return <ObjectArt id={id==='flowers'?'flower':'apple'}/>;
 return <svg className="object-art" viewBox="0 0 88 88" aria-hidden="true" focusable="false">
 {id==='gate'&&<><path d="M15 70V32L44 14 73 32V70" fill="#d9bc8c" stroke="#796344" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><path d="M26 70V42h36v28" fill="#f9edcd" stroke="#796344" strokeWidth="3"/><path d="m9 33 35-24 35 24" fill="none" stroke="#b17a57" strokeWidth="9" strokeLinecap="round"/></>}
 {id==='fountain'&&<><ellipse cx="44" cy="65" rx="33" ry="13" fill="#81b9c0" stroke="#6c886f" strokeWidth="4"/><path d="M44 62V22m0 0Q20 24 23 42m21-20Q68 24 65 42" stroke="#79b8c7" strokeWidth="5" fill="none" strokeLinecap="round"/><path d="M44 22v-9" stroke="#b6d9d5" strokeWidth="4" strokeLinecap="round"/></>}
 {id==='star'&&<path d="m44 8 11 23 26 4-19 18 4 26-22-12-23 12 5-26-19-18 26-4Z" fill="#edc65f" stroke="#aa8450" strokeWidth="3" strokeLinejoin="round"/>}
 </svg>
}
