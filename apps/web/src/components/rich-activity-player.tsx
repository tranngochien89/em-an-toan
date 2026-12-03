'use client';
import {useState} from 'react';
import {evaluateRichActivity,richRouteNext,type RichActivity} from '@eat/content-sdk';
type Response=string|string[]|Record<string,string>;
export function RichActivityPlayer({activity:a,disabled,onRespond}:{activity:RichActivity;disabled:boolean;onRespond:(correct:boolean)=>void}){
 const [selected,setSelected]=useState<string[]>([]),[order,setOrder]=useState(()=>a.items.map(i=>i.id)),[pairs,setPairs]=useState<Record<string,string>>({}),[choice,setChoice]=useState(''),[path,setPath]=useState<string[]>(()=>a.kind==='G05'?[a.start]:[]),[seen,setSeen]=useState(false),[show,setShow]=useState(false);
 const label=(id:string)=>a.items.find(i=>i.id===id)?.label||id;
 function reorder(index:number,delta:number){setOrder(v=>{const next=[...v],to=index+delta;if(to<0||to>=next.length)return v;[next[index],next[to]]=[next[to]!,next[index]!];return next})}
 function submit(){if(disabled||a.kind==='G06'&&(!seen||show))return;const response:Response=a.kind==='G02'?selected:a.kind==='G03'?pairs:a.kind==='G04'?order:a.kind==='G05'?path:choice;onRespond(evaluateRichActivity(a,response))}
 const next=a.kind==='G05'?richRouteNext(a,path):[];
 return <div className="rich-player" data-adapter={a.kind}>
 {a.kind==='G02'&&<div className="rich-grid" role="group" aria-label="Chọn các thẻ">{a.items.map(i=><button key={i.id} className="secondary" disabled={disabled} aria-pressed={selected.includes(i.id)} onClick={()=>setSelected(v=>v.includes(i.id)?v.filter(x=>x!==i.id):[...v,i.id])}>{i.label}{selected.includes(i.id)&&<span aria-hidden="true"> ✓</span>}</button>)}</div>}
 {a.kind==='G03'&&<div className="rich-pairs">{a.items.map(i=><label key={i.id}>{i.label}<select aria-label={'Ghép '+i.label} disabled={disabled} value={pairs[i.id]||''} onChange={e=>setPairs(v=>({...v,[i.id]:e.target.value}))}><option value="">Chọn cặp</option>{a.targets.map(t=><option key={t.id} value={t.id}>{t.label}</option>)}</select></label>)}</div>}
 {a.kind==='G04'&&<ol className="rich-order">{order.map((id,i)=><li key={id}><strong>{i+1}. {label(id)}</strong><button className="secondary" disabled={disabled||i===0} aria-label={'Đưa '+label(id)+' lên'} onClick={()=>reorder(i,-1)}>↑</button><button className="secondary" disabled={disabled||i===order.length-1} aria-label={'Đưa '+label(id)+' xuống'} onClick={()=>reorder(i,1)}>↓</button></li>)}</ol>}
 {a.kind==='G05'&&<><p className="route-trail" aria-live="polite">Tuyến: {path.map(label).join(' → ')}</p><div className="rich-grid" role="group" aria-label="Điểm kế tiếp">{next.map(id=><button key={id} className="secondary" disabled={disabled} onClick={()=>setPath(v=>richRouteNext(a,v).includes(id)?[...v,id]:v)}>{label(id)}</button>)}</div><button className="quiet" disabled={disabled||path.length<2} onClick={()=>setPath(v=>v.slice(0,-1))}>← Lùi một điểm</button></>}
 {a.kind==='G06'&&<><button className="secondary" disabled={disabled} aria-expanded={show} onClick={()=>{setSeen(true);setShow(v=>!v)}}>{show?'Úp thẻ':'Lật thẻ'}</button>{show&&<p className="rich-reveal">{a.reveal}</p>}<div className="rich-grid" role="group" aria-label="Chọn đáp án">{a.items.map(i=><button key={i.id} className="secondary" disabled={disabled||!seen||show} aria-pressed={choice===i.id} onClick={()=>setChoice(i.id)}>{i.label}</button>)}</div></>}
 <button className="primary" disabled={disabled||a.kind==='G06'&&(!seen||show)} onClick={submit}>Kiểm tra nhiệm vụ</button></div>
}
