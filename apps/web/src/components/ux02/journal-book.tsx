import {scenes,discoveryCount,type Discovery} from '../../lib/ux02-scenes';
import {gameNames} from '@eat/game-engine';
import {StarFriend} from './scene-art';
const base=(process.env.NEXT_PUBLIC_EAT_BASE_PATH||'')+'/ux02-art/';
type GameKind=keyof typeof gameNames;
export function JournalBook({discovery,games,routeDone}:{discovery:Discovery;games:readonly GameKind[];routeDone:boolean}){
 const total=Object.values(scenes).reduce((n,s)=>n+discoveryCount(discovery,s),0);
 return <div className="ux-notebook" aria-label="Nhật ký phiên trải nghiệm">
 <div className="ux-book-intro"><StarFriend className="ux-book-star"/><div><h2>Trang nhật ký phiên thử</h2><p>{total?('Em đã quan sát '+total+' đồ vật trong chuyến đi này.'):'Nhật ký đang chờ những điều em muốn khám phá.'}</p></div></div>
 <div className="ux-book-pages">{Object.values(scenes).map(s=>{const count=discoveryCount(discovery,s),labels=s.objects.filter(o=>(discovery[s.kind]||[]).includes(o.id)).map(o=>o.label);return <article key={s.kind} className="ux-book-memory" data-visited={count>0}><div className="ux-photo"><img src={base+s.kind+'.webp'} alt="" width={800} height={540} loading="lazy"/>{count>0&&<span className="ux-photo-stamp" aria-hidden="true">✓</span>}</div><h3>{s.name}</h3><p>{count?count+'/'+s.objects.length+' đồ vật: '+labels.join(', '):'Chưa có ghi chép'}</p></article>})}</div>
 {(routeDone||games.length>0)&&<div className="ux-book-notes">{routeDone&&<div><strong>Lối đi tưởng tượng</strong><p>Đã hoàn thành puzzle hai điểm.</p></div>}{games.length>0&&<div><strong>Trò chơi đã thử xong</strong><p>{games.map(k=>gameNames[k]).join(', ')}</p></div>}</div>}
 <p className="ux-book-footer">Nhật ký chỉ ở phiên hiện tại. Không phải hồ sơ năng lực hay chứng nhận kỹ năng.</p></div>
}
