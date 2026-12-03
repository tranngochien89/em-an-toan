'use client';
import {useEffect,useState,useRef} from 'react';
import {evaluateActivity,evaluateRoute,routeNext,gameNames,move,toggle,type Activity,type RouteGraph} from '@eat/game-engine';
import {answer,current,start,type Session} from '@eat/scenario-engine';
import {activities,previewStory} from '../lib/preview-activities';
import {MascotArt} from './world-art';
import {PreviewCanvas} from './preview-canvas';
import {ObjectArt,LibraryBackdrop,HuntScene,RouteStage,routeLabels} from './mission-art';
import type {Grade} from '@eat/content-sdk';
type Kind=keyof typeof gameNames;
const kinds=Object.keys(gameNames) as Kind[];
const titles:Record<Kind,string>={G01:'Chuyến đi thư viện',G02:'Thám tử thư viện',G03:'Khu vườn Bạn Sao',G04:'Câu chuyện tranh',G05:'Bản đồ ngôi sao',G06:'Thẻ thiên nhiên'};
const short:Record<Kind,string>={G01:'Câu chuyện',G02:'Tìm vật',G03:'Ghép cặp',G04:'Xếp thẻ',G05:'Bản đồ',G06:'Ôn tập'};
const graph:RouteGraph={nodes:['gate','flowers','fountain','apple','star'],edges:[['gate','flowers'],['gate','fountain'],['gate','apple'],['flowers','star'],['fountain','star'],['apple','star']],start:'gate',goal:'star',checkpoints:['flowers']};
const grades:{id:Grade;label:string;desc:string}[]=[{id:'primary-early',label:'Lớp 1–2',desc:'Nhìn tranh · chọn và nghe'},{id:'primary-late',label:'Lớp 3–5',desc:'Quan sát · ghép và giải thích'},{id:'lower-secondary',label:'Lớp 6–9',desc:'Phân tích · kiểm chứng lựa chọn'}];
function stopVoice(){if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel()}
function speakLocal(text:string,onState:(s:string)=>void):void{
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){onState('Thiết bị không hỗ trợ đọc; xem văn bản.');return}
 const voice=window.speechSynthesis.getVoices().find(v=>v.localService===true&&/^vi(?:-|_)/i.test(v.lang));
 if(!voice){onState('Chưa có giọng Việt cục bộ. Xem hướng dẫn bằng văn bản.');return}
 try{stopVoice();const u=new SpeechSynthesisUtterance(text);u.voice=voice;u.lang='vi-VN';u.rate=.85;u.onend=()=>onState('Đã đọc xong.');u.onerror=()=>onState('Đã dừng hoặc không đọc được.');window.speechSynthesis.speak(u);onState('Đang đọc bằng giọng cục bộ.')}catch{onState('Không đọc được; xem văn bản.')}
}
function chime(){
 try{const audio=new AudioContext(),osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.value=660;gain.gain.setValueAtTime(.035,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.15);osc.connect(gain);gain.connect(audio.destination);osc.onended=()=>{void audio.close().catch(()=>{})};osc.start();osc.stop(audio.currentTime+.16);void audio.resume().catch(()=>{})}catch{/* Optional sound. */}
}
function Story({onComplete,grade}:{onComplete:()=>void;grade:Grade}){
 const [session,setSession]=useState<Session>(()=>start(previewStory)),[pending,setPending]=useState<Session|null>(null),[message,setMessage]=useState('');
 const node=current(previewStory,session);
 const promptRef=useRef<HTMLParagraphElement>(null);
 function next(){if(!pending)return;stopVoice();setSession(pending);setPending(null);setMessage('');if(pending.complete)onComplete();else requestAnimationFrame(()=>promptRef.current?.focus())}
 return <div className="story-mission"><h2>{previewStory.title}</h2><div className="story-scene"><LibraryBackdrop chapter={session.nodeId}/><div className="story-chapter">{session.nodeId==='start'?'01 · Đến thư viện':session.nodeId==='desk'?'02 · Hỏi cô thủ thư':'02 · Góc thiên nhiên'}</div></div>{session.complete?<p className="practice-complete" data-narration>Đã tìm được câu chuyện!</p>:<><p className="activity-prompt" ref={promptRef} tabIndex={-1} data-narration>{node.prompt}</p>{grade==='lower-secondary'&&<p className="mission-hint">Chọn một cách hợp lý. Có thể có nhiều lựa chọn dẫn tới mục tiêu.</p>}<div className="options story-options">{node.options.map((o,i)=><button className="secondary" key={o.id} disabled={!!pending} onClick={()=>{stopVoice();const result=answer(previewStory,session,o.id);setMessage(result.feedback);if(result.correct)setPending(result.session);else setSession(result.session)}}><span aria-hidden="true" className="option-index">{String.fromCharCode(65+i)}</span>{o.label}</button>)}</div></>}<p className="feedback" role="status">{message}</p>{pending&&<button className="primary" onClick={next}>{pending.complete?'Hoàn thành nhiệm vụ':'Tiếp tục câu chuyện →'}</button>}</div>
}
function ActivityPlayer({activity:a,onComplete,grade}:{activity:Activity;onComplete:()=>void;grade:Grade}){
 const [selected,setSelected]=useState<string[]>([]),[order,setOrder]=useState(()=>a.items.map(i=>i.id)),[pairs,setPairs]=useState<Record<string,string>>({}),[choice,setChoice]=useState(''),[revealed,setRevealed]=useState(false),[seenCard,setSeenCard]=useState(false),[message,setMessage]=useState(''),[complete,setComplete]=useState(false),[path,setPath]=useState<string[]>([graph.start]);
 function check(){
  if(a.kind==='G06'&&(!seenCard||revealed)){setMessage('Hãy lật thẻ, quan sát rồi úp thẻ trước khi chọn.');return}
  const response=a.kind==='G02'?selected:a.kind==='G03'?pairs:a.kind==='G04'?order:choice;
  const correct=a.kind==='G05'?evaluateRoute(graph,path):evaluateActivity(a,response);
  if(correct){setComplete(true);setMessage(a.explanation);onComplete()}else setMessage(a.kind==='G05'?'Tuyến này chưa đi qua vườn hoa. Có thể quay lại và thử tuyến khác.':'Chưa khớp. Em có thể quan sát và thử lại.');
 }
 const pick=(id:string)=>{if(!complete)setSelected(v=>toggle(v,id))};
 const routes=routeNext(graph,path);
 const pickRoute=(id:string)=>{if(!complete)setPath(v=>routeNext(graph,v).includes(id)?[...v,id]:v)};
 return <div><h2>{a.title}</h2><p className="activity-prompt" data-narration>{a.prompt}</p>
 {a.kind==='G02'&&<><HuntScene items={a.items} selected={selected} disabled={complete} onPick={pick}/><p className="selection-count" aria-live="polite">Đã chọn {selected.length} vật · {grade==='lower-secondary'?'kiểm tra theo mục tiêu':'Chạm lại để bỏ chọn'}</p>{!complete&&<PreviewCanvas items={a.items} selected={selected} onPick={pick}/>}</>}
 {a.kind==='G03'&&<><p className="mission-hint">Kéo hình đến tên phù hợp hoặc dùng danh sách lựa chọn.</p><div className="activity-pairs">{a.items.map(i=><div className="pair-row" key={i.id}><div draggable={!complete} onDragStart={e=>e.dataTransfer.setData('text/plain',i.id)} className="pair-card"><ObjectArt id={i.id}/><span className="sr-only">{i.label}</span><span className="pair-indicator">{pairs[i.id]?'✓ Đã ghép':'Chưa ghép'}</span></div><label>{'Tên cho hình '+(a.items.indexOf(i)+1)}<select disabled={complete} aria-label={'Tên cho '+i.label} value={pairs[i.id]||''} onChange={e=>setPairs(v=>({...v,[i.id]:e.target.value}))}><option value="">Chọn tên</option>{a.targets.map(t=><option key={t.id} value={t.id}>{t.label}</option>)}</select></label></div>)}</div><div className="drop-targets">{a.targets.map(t=><div key={t.id} className="drop-target" onDragOver={e=>{if(!complete)e.preventDefault()}} onDrop={e=>{e.preventDefault();const id=e.dataTransfer.getData('text/plain');if(!complete&&a.items.some(i=>i.id===id))setPairs(v=>({...v,[id]:t.id}))}}>{t.label}</div>)}</div></>}
 {a.kind==='G04'&&<ol className="activity-order">{order.map((id,i)=>{const item=a.items.find(v=>v.id===id)!;return <li key={id}><span className="order-number">{i+1}</span><ObjectArt id={id}/><strong>{item.label}</strong><button className="secondary" aria-label={'Đưa '+item.label+' lên'} disabled={complete||i===0} onClick={()=>setOrder(v=>move(v,i,-1))}>↑</button><button className="secondary" aria-label={'Đưa '+item.label+' xuống'} disabled={complete||i===order.length-1} onClick={()=>setOrder(v=>move(v,i,1))}>↓</button></li>})}</ol>}
 {a.kind==='G05'&&<><RouteStage path={path} next={routes} disabled={complete} onPick={pickRoute}/><p className="route-trail" aria-live="polite">Tuyến đã chọn: {path.map(n=>routeLabels[n]).join(' → ')}</p><div className="route-controls" role="group" aria-label="Điều khiển tuyến đường"><button className="secondary" disabled={complete||path.length<2} onClick={()=>{setPath(v=>v.slice(0,-1));setMessage('')}}>← Quay lại một bước</button><button className="quiet" disabled={complete||path.length<2} onClick={()=>{setPath([graph.start]);setMessage('')}}>Về cổng</button></div></>}
 {a.kind==='G06'&&<><button className="recall-card" aria-label={revealed?'Úp thẻ':'Lật thẻ'} aria-expanded={revealed} onClick={()=>{setRevealed(v=>!v);setSeenCard(true)}}>{revealed?<><ObjectArt id="sunflower"/><span>Hoa hướng dương</span><small>Chạm để úp thẻ</small></>:<><span className="recall-symbol" aria-hidden="true">✦</span><span>{seenCard?'Lật lại thẻ':'Lật thẻ để khám phá'}</span></>}</button></>}
 {(a.kind==='G01'||a.kind==='G06')&&<div className="options" role="group" aria-label="Lựa chọn">{a.items.map(i=><button key={i.id} className="secondary choice-card" aria-label={i.label} aria-pressed={choice===i.id} disabled={complete||a.kind==='G06'&&(!seenCard||revealed)} onClick={()=>setChoice(i.id)}><ObjectArt id={i.id}/>{i.label}</button>)}</div>}
 <p className="feedback" role="status">{message}</p>{!complete&&<button className="primary" onClick={check}>Kiểm tra lựa chọn</button>}{complete&&<p className="practice-complete">✓ Hoàn thành nhiệm vụ thử</p>}</div>
}
export function GamePreview({grade,onGradeChange,onBack}:{grade:Grade;onGradeChange:(g:Grade)=>void;onBack:()=>void}){
 const [kind,setKind]=useState<Kind>('G01'),[round,setRound]=useState(0),[done,setDone]=useState<Kind[]>([]),[skin,setSkin]=useState('sun'),[sound,setSound]=useState(false),[voiceStatus,setVoiceStatus]=useState('');
 const activityRef=useRef<HTMLDivElement>(null);
 useEffect(()=>()=>stopVoice(),[]);
 const activity=activities.find(a=>a.kind===kind);
 function completed(){setDone(v=>v.includes(kind)?v:[...v,kind]);if(sound)chime()}
 function select(k:Kind){stopVoice();setVoiceStatus('');setKind(k);setRound(v=>v+1)}
 function speak(){const text=activityRef.current?.querySelector('[data-narration]')?.textContent?.trim();if(text)speakLocal(text,setVoiceStatus)}
 return <section className="game-preview"><button className="quiet" onClick={onBack}>← Trang đầu</button><div className="mission-header"><div><p className="eyebrow">Phòng trải nghiệm · bản duyệt người lớn</p><h1>Thế giới nhiệm vụ</h1><p>{grades.find(g=>g.id===grade)?.desc} · Không giới hạn thời gian</p></div><div className="mission-progress"><strong>{done.length}/6 nhiệm vụ thử</strong><progress max={6} value={done.length} aria-label="Tiến độ thử trò chơi"/></div></div>
 <div className="mission-grade" role="group" aria-label="Nhóm lớp chơi thử">{grades.map(g=><button key={g.id} className="secondary" aria-pressed={grade===g.id} onClick={()=>{stopVoice();setVoiceStatus('');onGradeChange(g.id)}}>{g.label}</button>)}</div>
 <div className="game-nav mission-nav" role="group" aria-label="Chọn nhiệm vụ">{kinds.map((k,i)=><button key={k} className="secondary" aria-label={k+' · '+titles[k]} aria-pressed={kind===k} onClick={()=>select(k)}><span className="mission-nav-number" aria-hidden="true">{done.includes(k)?'✓':String(i+1).padStart(2,'0')}</span><strong>{short[k]}</strong></button>)}</div>
 <div className="preview-layout mission-layout"><div className="panel preview-task"><div className="mission-toolbar"><span className="mission-kicker">{kind} · {gameNames[kind]}</span><div className="audio-tools"><button className="quiet" aria-pressed={sound} onClick={()=>setSound(v=>!v)}>{sound?'Tắt':'Bật'} âm báo</button><button className="quiet" onClick={speak}>Đọc hướng dẫn</button><button className="quiet" onClick={()=>{stopVoice();setVoiceStatus('Đã dừng đọc.')}}>Dừng đọc</button></div></div><p aria-live="polite" className="voice-status">{voiceStatus}</p><div className="activity-body" ref={activityRef} key={kind+'-'+round}>{kind==='G01'?<Story grade={grade} onComplete={completed}/>:activity&&<ActivityPlayer activity={activity} grade={grade} onComplete={completed}/>}</div><div className="mission-bottom"><button className="quiet" onClick={()=>{stopVoice();setVoiceStatus('');setRound(v=>v+1)}}>Chơi lại nhiệm vụ</button><button className="secondary" onClick={()=>select(kinds[(kinds.indexOf(kind)+1)%kinds.length]!)}>Nhiệm vụ kế tiếp →</button></div></div>
 <aside className="panel companion mission-companion" data-skin={skin}><MascotArt/><h2>Bạn Sao</h2><p className="practice-complete">{done.length===6?'✦ Huy hiệu khám phá':'☆ Bộ sưu tập nhiệm vụ'}</p><div className="badge-collection" aria-label="Sáu nhiệm vụ thử">{kinds.map((k,i)=><span key={k} data-done={done.includes(k)} aria-label={short[k]+(done.includes(k)?' đã hoàn thành':' chưa hoàn thành')}>{done.includes(k)?'✓':i+1}</span>)}</div><p className="muted">Huy hiệu chỉ ghi nhận phiên thử, không phải chứng nhận kỹ năng. Không cần điểm để chọn trò chơi.</p><div className="skin-row" role="group" aria-label="Trang trí Bạn Sao">{['sun','forest','ocean'].map((s,i)=><button className="secondary" key={s} aria-pressed={skin===s} onClick={()=>setSkin(s)}>{['Nắng','Rừng','Biển'][i]}</button>)}</div></aside></div></section>
}
