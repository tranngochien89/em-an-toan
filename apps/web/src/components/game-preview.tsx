'use client';
import {useEffect,useState} from 'react';
import {evaluateActivity,gameNames,move,toggle,type Activity} from '@eat/game-engine';
import {answer,current,start,type Session} from '@eat/scenario-engine';
import {activities,previewStory} from '../lib/preview-activities';
import {MascotArt} from './world-art';
import {PreviewCanvas} from './preview-canvas';
import type {Grade} from '@eat/content-sdk';
type Kind=keyof typeof gameNames;
const kinds=Object.keys(gameNames) as Kind[];
const titles:Record<Kind,string>={G01:'Chuyến đi thư viện',G02:'Thám tử thư viện',G03:'Khu vườn Bạn Sao',G04:'Câu chuyện tranh',G05:'Bản đồ ngôi sao',G06:'Thẻ thiên nhiên'};
function speakLocal(text:string):string{
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window))return 'Thiết bị không hỗ trợ đọc; xem nội dung văn bản.';
 const voice=window.speechSynthesis.getVoices().find(v=>v.localService===true&&/^vi(?:-|_)/i.test(v.lang));
 if(!voice)return 'Chưa có giọng tiếng Việt cục bộ. Nội dung vẫn đọc được trên màn hình.';
 try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.voice=voice;u.lang='vi-VN';u.rate=.85;window.speechSynthesis.speak(u);return 'Đang đọc bằng giọng cục bộ.'}catch{return 'Không đọc được; xem văn bản.'}
}
function chime(){
 try{const audio=new AudioContext(),osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.value=660;gain.gain.setValueAtTime(.035,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.15);osc.connect(gain);gain.connect(audio.destination);osc.onended=()=>{void audio.close().catch(()=>{})};osc.start();osc.stop(audio.currentTime+.16);void audio.resume().catch(()=>{})}catch{/* Audio is optional. */}
}
function Story({onComplete}:{onComplete:()=>void}){
 const [session,setSession]=useState<Session>(()=>start(previewStory)),[message,setMessage]=useState('');
 const node=current(previewStory,session);
 return <div><h2>{previewStory.title}</h2>{session.complete?<p>Đã tìm được câu chuyện!</p>:<><p className="activity-prompt">{node.prompt}</p><div className="options">{node.options.map(o=><button className="secondary" key={o.id} onClick={()=>{const result=answer(previewStory,session,o.id);setSession(result.session);setMessage(result.feedback);if(result.session.complete)onComplete()}}>{o.label}</button>)}</div></>}<p className="feedback" role="status">{message}</p></div>
}
function ActivityPlayer({activity:a,onComplete}:{activity:Activity;onComplete:()=>void}){
 const [selected,setSelected]=useState<string[]>([]),[order,setOrder]=useState(()=>a.items.map(i=>i.id)),[pairs,setPairs]=useState<Record<string,string>>({}),[choice,setChoice]=useState(''),[revealed,setRevealed]=useState(false),[message,setMessage]=useState(''),[complete,setComplete]=useState(false);
 function check(){
  const response=a.kind==='G02'?selected:a.kind==='G03'?pairs:a.kind==='G04'?order:choice;
  if(evaluateActivity(a,response)){setComplete(true);setMessage(a.explanation);onComplete()}else setMessage('Chưa khớp. Em có thể quan sát và thử lại.');
 }
 const pick=(id:string)=>{if(!complete)setSelected(v=>toggle(v,id))};
 return <div><h2>{a.title}</h2><p className="activity-prompt">{a.prompt}</p>
 {a.kind==='G02'&&<><div className="activity-scene" role="group" aria-label="Vật trong thư viện">{a.items.map(i=><button key={i.id} className="activity-item" aria-pressed={selected.includes(i.id)} disabled={complete} onClick={()=>pick(i.id)}><span aria-hidden="true">{i.icon}</span>{i.label}{selected.includes(i.id)&&<b>✓ Đã chọn</b>}</button>)}</div>{!complete&&<PreviewCanvas items={a.items} onPick={pick}/>}</>}
 {a.kind==='G03'&&<><p className="muted">Kéo thả bằng chuột hoặc chọn tên trong danh sách.</p><div className="activity-pairs">{a.items.map(i=><div className="pair-row" key={i.id}><div draggable={!complete} onDragStart={e=>e.dataTransfer.setData('text/plain',i.id)} className="pair-card"><span aria-hidden="true">{i.icon}</span>{i.label}</div><label>{'Tên cho '+i.label}<select disabled={complete} aria-label={'Tên cho '+i.label} value={pairs[i.id]||''} onChange={e=>setPairs(v=>({...v,[i.id]:e.target.value}))}><option value="">Chọn tên</option>{a.targets.map(t=><option key={t.id} value={t.id}>{t.label}</option>)}</select></label></div>)}</div><div className="drop-targets">{a.targets.map(t=><div key={t.id} className="drop-target" onDragOver={e=>{if(!complete)e.preventDefault()}} onDrop={e=>{e.preventDefault();const id=e.dataTransfer.getData('text/plain');if(!complete&&a.items.some(i=>i.id===id))setPairs(v=>({...v,[id]:t.id}))}}>{t.icon} {t.label}</div>)}</div></>}
 {a.kind==='G04'&&<ol className="activity-order">{order.map((id,i)=>{const item=a.items.find(v=>v.id===id)!;return <li key={id}><span aria-hidden="true">{item.icon}</span><strong>{item.label}</strong><button className="secondary" aria-label={'Đưa '+item.label+' lên'} disabled={complete||i===0} onClick={()=>setOrder(v=>move(v,i,-1))}>↑</button><button className="secondary" aria-label={'Đưa '+item.label+' xuống'} disabled={complete||i===order.length-1} onClick={()=>setOrder(v=>move(v,i,1))}>↓</button></li>})}</ol>}
 {a.kind==='G06'&&<><button className="secondary" onClick={()=>setRevealed(v=>!v)}>{revealed?'Úp thẻ':'Lật thẻ'}</button>{revealed&&<div className="recall-card">{a.reveal}</div>}</>}
 {(a.kind==='G01'||a.kind==='G05'||a.kind==='G06')&&<div className="options" role="group" aria-label="Lựa chọn">{a.items.map(i=><button key={i.id} className="secondary choice-card" aria-pressed={choice===i.id} disabled={complete} onClick={()=>setChoice(i.id)}><span aria-hidden="true">{i.icon} </span>{i.label}</button>)}</div>}
 <p className="feedback" role="status">{message}</p>{!complete&&<button className="primary" onClick={check}>Kiểm tra lựa chọn</button>}{complete&&<p className="practice-complete">✓ Hoàn thành nhiệm vụ thử</p>}</div>
}
export function GamePreview({grade,onBack}:{grade:Grade;onBack:()=>void}){
 const [kind,setKind]=useState<Kind>('G01'),[round,setRound]=useState(0),[done,setDone]=useState<Kind[]>([]),[skin,setSkin]=useState('sun'),[sound,setSound]=useState(false),[voiceStatus,setVoiceStatus]=useState('');
 useEffect(()=>()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel()},[]);
 const activity=activities.find(a=>a.kind===kind);
 const prompt=kind==='G01'?'Chuyến đi thư viện. Chọn một câu chuyện về cây cối.':activity?.prompt||'';
 function completed(){setDone(v=>v.includes(kind)?v:[...v,kind]);if(sound)chime()}
 function select(k:Kind){if('speechSynthesis' in window)window.speechSynthesis.cancel();setVoiceStatus('');setKind(k);setRound(v=>v+1)}
 return <section className="game-preview"><button className="quiet" onClick={onBack}>← Trang đầu</button><p className="eyebrow">Phòng trải nghiệm · không phải học liệu sinh tồn</p><h1>Thế giới nhiệm vụ</h1><p>{grade==='primary-early'?'Chọn trò chơi em muốn thử.':grade==='primary-late'?'Khám phá, quan sát và giải quyết từng nhiệm vụ.':'Thử các dạng tương tác và phân tích lựa chọn; không giới hạn thời gian.'} Bản duyệt dành cho người lớn.</p>
 <div className="preview-layout"><aside className="panel companion" data-skin={skin}><MascotArt/><h2>Bạn Sao</h2><p>{done.length}/6 nhiệm vụ thử</p><progress max={6} value={done.length} aria-label="Tiến độ thử trò chơi"/><p className="practice-complete">{done.length===6?'✦ Huy hiệu khám phá':'☆ Bộ sưu tập nhiệm vụ'}</p><p className="muted">Huy hiệu chỉ ghi nhận phiên thử; không phải chứng nhận kỹ năng.</p><div className="skin-row" role="group" aria-label="Trang trí Bạn Sao">{['sun','forest','ocean'].map((s,i)=><button className="secondary" key={s} aria-pressed={skin===s} onClick={()=>setSkin(s)}>{['Nắng','Rừng','Biển'][i]}</button>)}</div></aside>
 <div className="panel preview-task"><div className="game-nav" role="group" aria-label="Chọn nhiệm vụ">{kinds.map(k=><button key={k} className="secondary" aria-pressed={kind===k} onClick={()=>select(k)}>{k} · {titles[k]} {done.includes(k)?'✓':''}</button>)}</div><div className="audio-tools"><button className="quiet" aria-pressed={sound} onClick={()=>setSound(v=>!v)}>{sound?'Tắt':'Bật'} âm báo</button><button className="quiet" onClick={()=>setVoiceStatus(speakLocal(prompt))}>Đọc hướng dẫn</button><button className="quiet" onClick={()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();setVoiceStatus('Đã dừng đọc.')}}>Dừng đọc</button></div><p aria-live="polite" className="muted">{voiceStatus}</p><div className="activity-body" key={kind+'-'+round}>{kind==='G01'?<Story onComplete={completed}/>:activity&&<ActivityPlayer activity={activity} onComplete={completed}/>}</div><button className="quiet" onClick={()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();setRound(v=>v+1)}}>Chơi lại nhiệm vụ</button></div></div></section>
}
