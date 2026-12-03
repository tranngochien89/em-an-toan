import {useId} from 'react';
const ink='#795f45';
function Grove({x,y,s=1,variant=0}:{x:number;y:number;s?:number;variant?:number}){
 const foliage=['#739458','#87a466','#658853','#9cac69'][variant%4];
 return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
 <ellipse cx="7" cy="23" rx="29" ry="11" fill="#54623e" opacity=".16"/>
 <path d="M-4 23-2-10 8 20" fill="#98764f" stroke="#806445" strokeWidth="2"/>
 <path d="M-25 6Q-40-11-23-27-25-44-5-47 10-59 24-39 43-34 39-14 48 4 27 15 10 25-8 15-24 24-25 6Z" fill={foliage} stroke="#60794c" strokeWidth="1.8"/>
 <path d="M-23-20q9-18 22-16m2-6q14-1 20 12M-15 0q11-10 22-8m8 8q9-9 17-10" stroke="#b8c18b" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".7"/>
 <path d="M-11-27l4-4m19 5 4 3m-28 33 5-3m20-6 6-5" stroke="#456f48" strokeWidth="2" strokeLinecap="round" opacity=".65"/>
 </g>
}
function RoofHouse({x,y,s=1,roof='#b77c5c',school=false}:{x:number;y:number;s?:number;roof?:string;school?:boolean}){
 return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
 <path d="M-13 61 72 89 167 47 83 25Z" fill="#5b694c" opacity=".18"/>
 <path d="m8 6 79 24v48L8 54Z" fill="#ead8ac" stroke={ink} strokeWidth="1.8"/>
 <path d="m87 30 64-34v49L87 78Z" fill="#cfaf82" stroke={ink} strokeWidth="1.8"/>
 <path d="m-5 8 40-48 74 23 53 17-75 38Z" fill={roof} stroke={ink} strokeWidth="2" strokeLinejoin="round"/>
 <path d="m35-40 52 78 75-38-53-17Z" fill="#d59c77" stroke={ink} strokeWidth="1.5"/>
 {[-15,-5,5,15,25].map(n=><path key={n} d={'M'+(35+n*.6)+' '+(-40+n*.5)+' '+(87+n*.7)+' '+(38-n*.6)} stroke="#f1bf94" strokeWidth="1.5" opacity=".65" fill="none"/>)}
 {[0,1,2].map(n=><g key={n}><path d={'M'+(18+n*22)+' '+(18+n*6.7)+'l12 4v18l-12-4Z'} fill="#81a6a1" stroke="#826c53" strokeWidth="1.5"/><path d={'M'+(24+n*22)+' '+(20+n*6.7)+'v18'} stroke="#f1e3be" strokeWidth="2"/></g>)}
 <path d="m108 29 19-10v37l-19 10Z" fill="#8e7858" stroke={ink} strokeWidth="1.5"/>
 {school&&<><path d="m5 53 82 25 64-33 0 9-64 33-82-25Z" fill="#b89674" stroke={ink} strokeWidth="1.5"/><path d="m9 0 70 21" stroke="#f5e1b4" strokeWidth="5"/><path d="m96 17 47-25" stroke="#e1cfaa" strokeWidth="4"/></>}
 </g>
}
function Field({x,y,w,h,angle=0,tone='#9eb86e'}:{x:number;y:number;w:number;h:number;angle?:number;tone?:string}){
 return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}><rect x="0" y="0" width={w} height={h} rx="9" fill={tone} stroke="#8b9c63" strokeWidth="1.5"/>{Array.from({length:Math.floor(h/11)},(_,i)=><g key={i}><path d={'M7 '+(7+i*11)+'Q'+w*.42+' '+(3+i*11)+' '+(w-7)+' '+(7+i*11)} fill="none" stroke="#dbe2a2" strokeWidth="3.2" strokeLinecap="round"/><path d={'M8 '+(10+i*11)+'H'+(w-8)} stroke="#6f9755" strokeWidth="1.4" opacity=".7"/></g>)}</g>
}
export function WorldMapArt(){
 const id=useId()+'-map-grain';
 const trees:[number,number,number,number][]=[[18,132,.8,0],[74,101,.68,1],[121,91,.53,2],[269,154,.75,1],[317,113,.58,0],[506,100,.67,2],[728,106,.72,1],[768,198,.85,0],[459,238,.65,2],[33,304,.74,3],[91,340,.8,0],[265,354,.62,3],[318,409,.59,1],[22,523,.93,2],[91,568,.69,0],[289,579,.7,1],[400,612,.66,3],[528,602,.68,1],[762,540,.8,0],[765,611,.68,2],[724,359,.73,2],[564,349,.55,1],[403,103,.66,3],[445,490,.7,1],[673,303,.65,1],[280,282,.55,0]];
 return <svg className="ux-world-map-art" viewBox="0 0 800 640" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
 <defs><pattern id={id} width="31" height="23" patternUnits="userSpaceOnUse"><path d="M2 4h2m11 5 2 1m9 9h2m-16-2h2" stroke="#665e3c" opacity=".12" strokeWidth="1.2" strokeLinecap="round"/><circle cx="18" cy="2" r=".8" fill="#fff5d6" opacity=".65"/></pattern></defs>
 <rect width="800" height="640" fill="#c6d29a"/>
 <path d="M0 0H800v93q-94 46-175 9-80-39-163 9-92 56-185-12Q121 16 0 78Z" fill="#aec58b"/>
 <path d="M0 22Q103 8 211 67T410 56 617 41 800 56V0H0Z" fill="#91b27b"/>
 <path d="M0 376Q105 336 214 377T436 386 631 357 800 392v248H0Z" fill="#b9c68a"/>
 <path d="M0 594q122-54 243-12 96 39 202-11 133-49 355 3v66H0Z" fill="#a6bd7b"/>
 <Field x={65} y={43} w={167} h={55} angle={7} tone="#b2c77c"/><Field x={306} y={18} w={130} h={55} angle={-7}/><Field x={565} y={20} w={151} h={58} angle={8} tone="#b7c477"/>
 <Field x={48} y={365} w={118} h={62} angle={-9} tone="#90b777"/><Field x={184} y={376} w={115} h={54} angle={9}/><Field x={548} y={260} w={114} h={57} angle={-8} tone="#a9be78"/>
 <path d="M-35 111Q117 131 168 208T333 279Q424 265 467 328T577 352Q684 333 838 268" fill="none" stroke="#a7ad73" strokeWidth="91" strokeLinecap="round"/>
 <path d="M-35 111Q117 131 168 208T333 279Q424 265 467 328T577 352Q684 333 838 268" fill="none" stroke="#d9d09d" strokeWidth="82" strokeLinecap="round"/>
 <path d="M-35 111Q117 131 168 208T333 279Q424 265 467 328T577 352Q684 333 838 268" fill="none" stroke="#77b6bc" strokeWidth="64" strokeLinecap="round"/>
 <path d="M-35 101Q117 121 168 198T333 269Q424 255 467 318T577 342Q684 323 838 258" fill="none" stroke="#8fc9cb" strokeWidth="17" strokeLinecap="round"/>
 <g stroke="#d4e6d4" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".85"><path d="M25 123q20 3 38 12m37 19 24 21m76 66q15 13 35 18m48 23h36m88 4q13 9 26 24m57 40 30 9m52-1 39-7m55-18 30-10m40-18 35-12"/></g>
 <path d="M193 143Q275 117 347 166T403 247L414 330Q429 408 533 443L650 482M414 330Q335 355 283 440L186 503M347 166Q474 146 599 156M186 503Q264 554 388 565T650 482" fill="none" stroke="#9c9e6b" strokeWidth="35" strokeLinecap="round"/>
 <path d="M193 143Q275 117 347 166T403 247L414 330Q429 408 533 443L650 482M414 330Q335 355 283 440L186 503M347 166Q474 146 599 156M186 503Q264 554 388 565T650 482" fill="none" stroke="#ebd5a6" strokeWidth="28" strokeLinecap="round"/>
 <path d="M193 143Q275 117 347 166T403 247L414 330Q429 408 533 443L650 482M414 330Q335 355 283 440L186 503M347 166Q474 146 599 156M186 503Q264 554 388 565T650 482" fill="none" stroke="#f5e5bd" strokeWidth="13" strokeLinecap="round" opacity=".55"/>
 <g transform="translate(407 283) rotate(-8)"><rect x="-24" y="-46" width="48" height="92" rx="3" fill="#ac845b" stroke="#7f6849" strokeWidth="2"/>{Array.from({length:8},(_,i)=><path key={i} d={'M-20 '+(-40+i*11)+'h40'} stroke="#d7b585" strokeWidth="6"/>)}<path d="M-25-50V50m50-100V50" stroke="#795f44" strokeWidth="5" strokeLinecap="round"/><path d="M-25-48V48m50-96V48" stroke="#d7b585" strokeWidth="2" strokeLinecap="round"/></g>
 <g><RoofHouse x={106} y={91} s={.62} roof="#a97959"/><RoofHouse x={213} y={100} s={.5} roof="#c48b62"/><path d="M106 181q55-23 124-18" stroke="#f1dcb0" strokeWidth="12" fill="none" strokeLinecap="round"/><path d="M86 166h80m-70-8v21m18-25v22m18-22v20m18-22v19" stroke="#8e7350" strokeWidth="3" fill="none"/></g>
 <g><RoofHouse x={541} y={120} s={.95}/><RoofHouse x={646} y={97} s={.49} roof="#9a8967"/><path d="M533 198q84 25 171-17" fill="none" stroke="#d6bc88" strokeWidth="13" strokeLinecap="round"/><Field x={672} y={195} w={68} h={47} angle={-10}/></g>
 <g><ellipse cx="188" cy="466" rx="115" ry="58" fill="#c4c88d"/><Field x={107} y={450} w={77} h={45} angle={-8}/><Field x={199} y={424} w={82} h={54} angle={9} tone="#a8bc76"/><path d="m133 431 40-29 48 24-44 27Z" fill="#b5835e" stroke={ink} strokeWidth="2"/><path d="M138 431v32m38-11v29m40-55v30" fill="none" stroke="#95704e" strokeWidth="5"/><path d="m130 465 47 16 45-23" stroke="#a98258" strokeWidth="6" fill="none"/></g>
 <g><path d="m495 438 121-43 126 52-118 73Z" fill="#e6d1a3" stroke="#baad85" strokeWidth="2"/><RoofHouse x={552} y={411} s={1.18} roof="#bb7859" school/><path d="m499 454 124 57 118-60" fill="none" stroke="#f4e4bd" strokeWidth="6"/><path d="m524 461 70 33m-69-41 70 33" fill="none" stroke="#ccad80" strokeWidth="2"/><path d="m625 505 0-54 29 8-29 10" stroke="#8c7655" strokeWidth="2" fill="#c87c5d"/></g>
 {trees.map(([x,y,s,variant],i)=><Grove key={i} x={x} y={y} s={s} variant={variant}/>)}
 {Array.from({length:48},(_,i)=>{const x=(i*137+17)%800,y=(i*79+31)%640;if(y>100&&y<359)return null;return <g key={i} opacity=".72"><path d={'M'+x+' '+y+'q-5-9-8-8m8 8q4-12 9-11'} fill="none" stroke="#779558" strokeWidth="2.6" strokeLinecap="round"/><circle cx={x+6} cy={y-9} r="2.8" fill={i%3?'#f0d084':'#d2a085'}/></g>})}
 <rect width="800" height="640" fill={'url(#'+id+')'} pointerEvents="none"/>
 </svg>
}
