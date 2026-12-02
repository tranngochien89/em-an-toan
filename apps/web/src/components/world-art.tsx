import type {Topic} from '@eat/content-sdk';

// Original, decorative, non-instructional vector art. No third-party assets.
export function MascotArt(){
 return <svg className="mascot-art" viewBox="0 0 360 264" fill="none" aria-hidden="true" focusable="false">
  <rect x="8" y="8" width="344" height="248" rx="32" fill="#DDF2FF"/>
  <circle cx="289" cy="57" r="29" fill="#FFE4A4"/>
  <path d="M24 91h67c10-24 36-25 48 0h31c-7-23-28-38-48-30-16-22-51-19-62 0-19-5-37 7-36 30Z" fill="white" opacity=".85"/>
  <path d="M17 181C71 126 112 158 163 132c57-30 115-6 181 47v65H17Z" fill="#AFDCC8"/>
  <path d="M8 207c72-32 111-28 173-2 58 24 105 16 171-7v25c0 18-12 33-32 33H40c-17 0-32-15-32-33Z" fill="#80C8AC"/>
  <path d="M23 224c95-30 153 9 240 0 24-2 56-9 78-18" stroke="#EDF9DB" strokeWidth="7" strokeLinecap="round"/>
  <ellipse cx="179" cy="216" rx="74" ry="11" fill="#447C75" opacity=".16"/>
  <path d="M119 175l-25 16m146-17 24 18M149 192l-8 21m72-21 8 21" stroke="#203454" strokeWidth="8" strokeLinecap="round"/>
  <path d="M180 47 207 104 268 111 224 153 237 215 180 184 124 215 136 153 92 111 153 104Z" fill="#FDCB66" stroke="#203454" strokeWidth="5" strokeLinejoin="round"/>
  <path d="M180 65 201 111 242 119" stroke="#FFF3B9" strokeWidth="7" strokeLinecap="round"/>
  <ellipse cx="163" cy="143" rx="6" ry="8" fill="#203454"/><ellipse cx="197" cy="143" rx="6" ry="8" fill="#203454"/>
  <path d="M168 160q12 13 24 0" stroke="#203454" strokeWidth="4" strokeLinecap="round"/>
  <ellipse cx="151" cy="156" rx="7" ry="4" fill="#F18F72"/><ellipse cx="209" cy="156" rx="7" ry="4" fill="#F18F72"/>
  <path d="M46 143v18m-9-9h18M302 125v18m-9-9h18M276 86v12m-6-6h12" stroke="#2478BA" strokeWidth="3" strokeLinecap="round"/>
  <circle cx="63" cy="196" r="4" fill="#FFF7DD"/><circle cx="290" cy="202" r="5" fill="#FFF7DD"/>
 </svg>
}
const palettes:Record<Topic,{sky:string;hill:string;ground:string;accent:string}> = {
 'water-safety':{sky:'#D6F2FF',hill:'#A7DCC0',ground:'#83C8AB',accent:'#2789BD'},
 'fire-safety':{sky:'#FFE8D8',hill:'#F3C9A3',ground:'#9CC7A4',accent:'#C75A18'},
 'personal-safety':{sky:'#E0F5ED',hill:'#B7DFC0',ground:'#90C9AC',accent:'#197C69'},
 'road-safety':{sky:'#E9E6FF',hill:'#C6C8ED',ground:'#AAC4CA',accent:'#5358B2'}
};
export function WorldArt({topic}:{topic:Topic}){
 const c=palettes[topic];
 return <svg className="world-art" viewBox="0 0 320 148" fill="none" aria-hidden="true" focusable="false">
  <rect width="320" height="148" rx="18" fill={c.sky}/>
  <circle cx="266" cy="29" r="18" fill="#FFE2A1"/>
  <path d="M17 37h67c-2-9-11-12-21-10-12-17-29-9-32 1-8-1-13 3-14 9Z" fill="#fff" opacity=".9"/>
  <path d="M0 95Q72 43 147 83T320 76V148H0Z" fill={c.hill}/>
  <path d="M0 111Q80 88 166 107T320 101V148H0Z" fill={c.ground}/>
  {topic==='water-safety'&&<>
   <path d="M0 119Q81 88 150 111T320 105V148H0Z" fill="#6BC4EC"/>
   <path d="M8 130q19-6 38 0m63-10q25-7 50 0m67 12q26-7 52 0" stroke="#E8F8FF" strokeWidth="3" strokeLinecap="round"/>
   <path d="M39 99V63l32-24 32 24v36" fill="#FFF2D6" stroke="#31516A" strokeWidth="2.5" strokeLinejoin="round"/>
   <path d="m32 66 39-31 39 31" stroke={c.accent} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
   <rect x="62" y="73" width="17" height="25" rx="3" fill="#A8D7E7"/>
   <path d="M208 87v24m43-24v24m-51-25h59" stroke="#8D694F" strokeWidth="5" strokeLinecap="round"/>
   <path d="M180 104h99" stroke="#F5DDB0" strokeWidth="8" strokeLinecap="round"/>
  </>}
  {topic==='fire-safety'&&<>
   <rect x="69" y="48" width="126" height="76" rx="8" fill="#FFF4DC" stroke="#5D6268" strokeWidth="2.5"/>
   <path d="M59 52l73-34 73 34" stroke={c.accent} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round"/>
   <rect x="117" y="84" width="30" height="40" rx="4" fill="#8DA7B6"/>
   <rect x="83" y="68" width="23" height="23" rx="4" fill="#B6DBED"/>
   <rect x="157" y="68" width="23" height="23" rx="4" fill="#B6DBED"/>
   <path d="M231 75v46m-18-16h36" stroke="#496F62" strokeWidth="4" strokeLinecap="round"/>
   <circle cx="231" cy="65" r="22" fill="#79AD8B"/>
   <path d="M26 135h268" stroke="#F4D6AD" strokeWidth="9" strokeLinecap="round"/>
  </>}
  {topic==='personal-safety'&&<>
   <path d="M160 31q33 12 60 16v32c0 25-21 43-60 58-39-15-60-33-60-58V47q27-4 60-16Z" fill="#F8FFF8" stroke={c.accent} strokeWidth="4" strokeLinejoin="round"/>
   <path d="M160 92c-25-14-30-29-16-34 7-3 13 0 16 6 4-6 10-9 17-6 14 5 8 20-17 34Z" fill="#E9A194"/>
   <circle cx="52" cy="79" r="22" fill="#74B19A"/><path d="M52 100v23" stroke="#526B64" strokeWidth="5" strokeLinecap="round"/>
   <circle cx="269" cy="81" r="25" fill="#74B19A"/><path d="M269 102v21" stroke="#526B64" strokeWidth="5" strokeLinecap="round"/>
   <path d="M14 135Q80 122 113 135m94 0q48-14 99 0" stroke="#F4F0D6" strokeWidth="7" strokeLinecap="round"/>
  </>}
  {topic==='road-safety'&&<>
   <rect x="33" y="48" width="44" height="63" rx="4" fill="#FDF8EB" stroke="#6B7894" strokeWidth="2"/>
   <rect x="89" y="31" width="62" height="80" rx="5" fill="#F4E6C6" stroke="#6B7894" strokeWidth="2"/>
   <rect x="165" y="57" width="53" height="54" rx="4" fill="#F9F5F1" stroke="#6B7894" strokeWidth="2"/>
   {[48,102,124,178,197].map((x,i)=><rect key={x} x={x} y={i===1||i===2?47:68} width="11" height="15" rx="2" fill="#A7CDE0"/>)}
   <path d="M0 114h320v34H0Z" fill="#7B89A1"/>
   <path d="M10 132h42m34 0h42m34 0h42m34 0h42" stroke="#F5E7BE" strokeWidth="3" strokeLinecap="round"/>
   <path d="M260 43v69" stroke="#536176" strokeWidth="5"/><rect x="250" y="31" width="20" height="38" rx="6" fill="#536176"/>
   <circle cx="260" cy="39" r="4" fill="#EAA0A0"/><circle cx="260" cy="50" r="4" fill="#FFE5AA"/><circle cx="260" cy="61" r="4" fill="#B5DEB5"/>
  </>}
 </svg>
}
