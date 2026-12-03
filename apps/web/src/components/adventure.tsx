'use client';
import { useEffect, useRef, useState } from 'react';
import type { Grade, Scenario, Topic } from '@eat/content-sdk';
import { start, answer, current, type Session } from '@eat/scenario-engine';
import { gameNames } from '@eat/game-engine';
import { GameLab } from './game-lab';
import { PhaserLab } from './phaser-lab';
import { GamePreview } from './game-preview';
import {RichActivityPlayer} from './rich-activity-player';
import {LessonNarration} from './lesson-narration';
import {richFixtures} from '../lib/rich-fixtures';
import { MascotArt, WorldArt } from './world-art';
import { registerOffline } from '../lib/offline';
import { readProgress, saveProgress, clearProgress } from '../lib/progress';

const worlds: {id:Topic;icon:string;name:string;desc:string;color:string}[] = [
 {id:'water-safety',icon:'🌊',name:'Sông nước an toàn',desc:'Khám phá bến sông và hồ bơi.',color:'water'},
 {id:'fire-safety',icon:'🏠',name:'Biệt đội thoát hiểm',desc:'Nhận diện dấu hiệu và lối đi.',color:'fire'},
 {id:'personal-safety',icon:'🛡️',name:'Lá chắn bản thân',desc:'Tôn trọng cơ thể và tìm hỗ trợ.',color:'personal'},
 {id:'road-safety',icon:'🚲',name:'Thành phố an toàn',desc:'Quan sát môi trường giao thông.',color:'road'},
];
const grades:{id:Grade;name:string;desc:string}[]=[
 {id:'primary-early',name:'Lớp 1–2',desc:'Tranh lớn, chữ ngắn'},
 {id:'primary-late',name:'Lớp 3–5',desc:'Quan sát và suy nghĩ'},
 {id:'lower-secondary',name:'Lớp 6–9',desc:'Thử thách suy luận'},
];
const demo:Scenario={schemaVersion:1,id:'DEMO-001',revision:1,locale:'vi-VN',topic:'water-safety',grade:'primary-early',title:'Xưởng hình học',objective:'Thử luồng lựa chọn, phản hồi và hoàn thành; không phải bài an toàn.',gameKind:'G01',status:'draft',start:'n1',sources:[],nodes:[
 {id:'n1',prompt:'Hình nào có đường bao tròn?',options:[{id:'a',label:'■ Hình vuông',feedback:'Thử quan sát lại đường bao nhé.',correct:false,next:null},{id:'b',label:'● Hình tròn',feedback:'Đúng, đó là hình tròn.',correct:true,next:'n2'}]},
 {id:'n2',prompt:'Hình nào có ba cạnh?',options:[{id:'a',label:'▲ Hình tam giác',feedback:'Đúng rồi! Hoàn thành bài thử.',correct:true,next:null},{id:'b',label:'■ Hình vuông',feedback:'Thử đếm số cạnh nhé.',correct:false,next:null}]}
]};
type Screen='home'|'age'|'map'|'world'|'lesson'|'result'|'adult'|'games';
export function Adventure({scenarios}:{scenarios:Scenario[]}) {
 const [screen,setScreen]=useState<Screen>('home');
 const [grade,setGrade]=useState<Grade>('primary-early');
 const [topic,setTopic]=useState<Topic>('water-safety');
 const [lesson,setLesson]=useState<Scenario|null>(null);
 const [session,setSession]=useState<Session|null>(null);
 const [feedback,setFeedback]=useState('');
 const [advance,setAdvance]=useState(false);
 const [pending,setPending]=useState<Session|null>(null);
 const [done,setDone]=useState<string[]>([]);
 const [offline,setOffline]=useState('Chưa kiểm tra');
 const [reset,setReset]=useState(false);
 const mainRef=useRef<HTMLElement>(null);
 const lastScreen=useRef<Screen>('home');
 useEffect(()=>{if(lastScreen.current!==screen){lastScreen.current=screen;const heading=mainRef.current?.querySelector('h1');heading?.setAttribute('tabindex','-1');heading?.focus()}},[screen]);
 useEffect(()=>{const p=readProgress();setGrade(p.grade);setDone(p.done)},[]);
 function open(s:Scenario){setLesson(s);setSession(start(s));setPending(null);setFeedback('');setAdvance(false);setScreen('lesson')}
 function respond(id:string){if(!lesson||!session||advance)return;const a=answer(lesson,session,id);setFeedback(a.feedback);if(a.correct){setPending(a.session);setAdvance(true)}else setSession(a.session)}
 function next(){if(!pending||!lesson)return;setSession(pending);setPending(null);setAdvance(false);setFeedback('');if(pending.complete){if(lesson.status==='published'){const updated=[...new Set([...done,lesson.id+'@'+lesson.revision])];setDone(updated);saveProgress({grade,done:updated})}setScreen('result')}}
 const selected=worlds.find(w=>w.id===topic)!;
 const available=scenarios.filter(s=>s.topic===topic&&s.grade===grade);
 const node=lesson&&session?current(lesson,session):null;
 return <div className="shell" data-grade={grade}>
  <a className="skip-link" href="#main">Bỏ qua điều hướng</a>
  <header className="topbar"><button className="brand" onClick={()=>setScreen('home')}><span className="logo">✦</span> Em An Toàn</button><span className="pill">R03 · Bản duyệt</span><button className="quiet" onClick={()=>setScreen('adult')}>Góc người lớn</button></header>
  <aside className="notice"><strong>Bản duyệt kỹ thuật.</strong> Dành cho người lớn. Học liệu chưa được chuyên gia nghiệm thu; không dùng để huấn luyện trẻ.</aside>
  <main id="main" ref={mainRef} tabIndex={-1}>
   {screen==='home'&&<section className="hero panel"><div><p className="eyebrow">Thế giới phiêu lưu 2D</p><h1>Chơi để học,<br/>học để an toàn!</h1><p>Khám phá bốn vùng đất và làm quen với cách ứng dụng hoạt động.</p><div className="actions"><button className="primary" onClick={()=>setScreen('age')}>Bắt đầu phiêu lưu →</button><button className="secondary" onClick={()=>setScreen('games')}>Trải nghiệm 6 mini-game</button><a className="ux02-entry" href={(process.env.NEXT_PUBLIC_EAT_BASE_PATH||'')+'/ux02/'}>Khám phá giao diện UX02 mới →</a><a className="ux02-entry" href={(process.env.NEXT_PUBLIC_EAT_BASE_PATH||'')+'/ux03/'}>Thử thế giới UX03 →</a></div><p className="muted">Không tài khoản · Không quảng cáo · Tiến độ cục bộ</p></div><div className="hero-art" aria-hidden="true"><MascotArt/><span className="mascot-label">Bạn Sao · Người bạn đồng hành</span></div></section>}
   {screen==='age'&&<section><button className="quiet" onClick={()=>setScreen('home')}>← Trang đầu</button><h1>Chọn nhóm lớp</h1><p>Không cần nhập tên hay ngày sinh.</p><div className="tiles">{grades.map((g,i)=><button key={g.id} className="panel grade" aria-pressed={grade===g.id} onClick={()=>{setGrade(g.id);saveProgress({grade:g.id,done})}}><span className="tile-icon">{['🌱','⭐','🧭'][i]}</span><strong>{g.name}</strong><span>{g.desc}</span></button>)}</div><button className="primary" onClick={()=>setScreen('map')}>Khám phá bản đồ →</button></section>}
   {screen==='map'&&<section><button className="quiet" onClick={()=>setScreen('age')}>← Đổi nhóm lớp</button><h1>Bản đồ phiêu lưu</h1><div className="map-intro"><p>{grade==='primary-early'?'Chọn một vùng em thích.':grade==='primary-late'?'Khám phá bốn vùng theo cách của em.':'Chọn chủ đề để tìm hiểu và phân tích tình huống.'} Không cần điểm thưởng.</p><span className="grade-label">{grades.find(g=>g.id===grade)?.name}</span></div><div className="world-grid">{worlds.map(w=><button key={w.id} className={'world '+w.color} onClick={()=>{setTopic(w.id);setScreen('world')}}><WorldArt topic={w.id}/><div className="world-copy"><strong>{w.name}</strong><span>{w.desc}</span><span className="small-pill">{scenarios.filter(s=>s.topic===w.id&&s.grade===grade).length} bài đã qua cổng phát hành</span><span className="world-cta" aria-hidden="true">Khám phá →</span></div></button>)}</div></section>}
   {screen==='world'&&<section><button className="quiet" onClick={()=>setScreen('map')}>← Bản đồ</button><div className={'world-banner '+selected.color}><div><p className="eyebrow">Vùng phiêu lưu</p><h1>{selected.name}</h1><p>{selected.desc}</p></div><WorldArt topic={selected.id}/></div><h2>Nhiệm vụ</h2>{!available.length?<div className="panel empty"><h3>Học liệu đang được chuẩn bị</h3><p>Chưa có bài đã qua cổng phát hành cho nhóm lớp này. Người lớn có thể trải nghiệm các cơ chế game trung tính trước.</p><button className="secondary" onClick={()=>setScreen('games')}>Trải nghiệm 6 mini-game</button><button className="secondary" onClick={()=>open(demo)}>Thử luồng game</button></div>:<div className="tiles">{available.map(s=><button className="panel lesson-tile" key={s.id} onClick={()=>open(s)}><strong>{s.title}</strong><span>{gameNames[s.gameKind]}</span>{done.includes(s.id+'@'+s.revision)&&<span>✓ Đã luyện</span>}</button>)}</div>}</section>}
   {screen==='lesson'&&lesson&&node&&<section className="panel lesson"><button className="quiet" onClick={()=>setScreen(lesson.status==='draft'?'home':'world')}>← Dừng nhiệm vụ</button><p className="eyebrow">{lesson.status==='draft'?'Mẫu kỹ thuật không phải học liệu an toàn':gameNames[lesson.gameKind]}</p><h1>{lesson.title}</h1><h2>{node.prompt}</h2><LessonNarration key={lesson.id+'@'+lesson.revision+':'+node.id} text={node.prompt}/>{node.activity?<RichActivityPlayer key={lesson.id+'@'+lesson.revision+':'+node.id} activity={node.activity} disabled={advance} onRespond={ok=>{const option=node.options.find(o=>o.correct===ok);if(option)respond(option.id)}}/>:<div className="options">{node.options.map(o=><button className="secondary" key={o.id} disabled={advance} onClick={()=>respond(o.id)}>{o.label}</button>)}</div>}<p className="feedback" role="status">{feedback}</p>{advance&&<button className="primary" onClick={next}>Tiếp tục →</button>}</section>}
   {screen==='result'&&<section className="panel result"><span className="tile-icon">🏅</span><h1>Đã hoàn thành!</h1><p>{lesson?.status==='draft'?'Bạn đã thử thành công luồng kỹ thuật. Bài thử này không tính vào tiến độ học liệu.':'Đã lưu tiến độ luyện tập trên thiết bị. Đây không phải chứng chỉ cứu hộ.'}</p><button className="primary" onClick={()=>setScreen('map')}>Về bản đồ</button></section>}
   {screen==='games'&&<GamePreview grade={grade} onGradeChange={g=>{setGrade(g);saveProgress({grade:g,done})}} onBack={()=>setScreen('home')}/>}
   {screen==='adult'&&<section><button className="quiet" onClick={()=>setScreen('home')}>← Trang đầu</button><h1>Góc người lớn</h1><div className="panel"><h2>An toàn và quyền riêng tư</h2><p>Học liệu qua cổng kỹ thuật: {scenarios.length}. Cổng không tự chứng minh tư cách chuyên gia; maintainer phải xác minh review. Tiến độ: {done.length} revision. Không gửi dữ liệu trẻ đến backend.</p><button className="secondary" onClick={()=>{setOffline('Đang kiểm tra');registerOffline().then(setOffline)}}>Thử bật hỗ trợ offline</button><p role="status">{offline}</p>{process.env.NODE_ENV==='production'?<p><a href={(process.env.NEXT_PUBLIC_EAT_BASE_PATH||'')+'/offline/index.html'}>Mở trình đọc gói ngoại tuyến</a></p>:<p className="muted">Trình đọc gói riêng khả dụng trong bản static export.</p>}<button className="secondary" onClick={()=>setReset(true)}>Xóa tiến độ</button>{reset&&<div role="group" aria-label="Xác nhận xóa"><p>Xóa dữ liệu tiến độ trên thiết bị?</p><button className="primary" onClick={()=>{clearProgress();setDone([]);setGrade('primary-early');setReset(false)}}>Xác nhận xóa</button><button className="quiet" onClick={()=>setReset(false)}>Hủy</button></div>}</div><div className="panel"><h2>Trải nghiệm sản phẩm</h2><p>Chơi thử sáu adapter, không dùng học liệu an toàn chưa được duyệt.</p><button className="primary" onClick={()=>setScreen('games')}>Trải nghiệm 6 mini-game</button></div><div className="panel"><h2>Kiểm thử bộ đọc học liệu v2</h2><p>Năm nhiệm vụ trung tính dùng cùng bộ đọc dữ liệu sẽ được sử dụng cho bài học được duyệt; không tính tiến độ.</p><div className="rich-grid">{richFixtures.map(s=><button key={s.id} className="secondary" onClick={()=>open(s)}>{s.gameKind} · {s.title}</button>)}</div></div><GameLab/><div className="panel"><h2>Phaser lab</h2><p>Thử khả năng dựng cảnh 2D. Không có nội dung sinh tồn.</p><PhaserLab/></div></section>}
  </main>
  <footer><button className="quiet" onClick={()=>setScreen('home')}>⌂ Trang đầu</button><button className="quiet" onClick={()=>setScreen('map')}>🗺 Bản đồ</button><span>Em An Toàn · bản duyệt</span></footer>
 </div>;
}
