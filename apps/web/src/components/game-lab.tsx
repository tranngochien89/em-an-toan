'use client';
import {useState} from 'react';
import {sameSet,sameOrder,move,matchPairs,toggle,gameNames} from '@eat/game-engine';
type Kind=keyof typeof gameNames;
const keys=Object.keys(gameNames) as Kind[];
const shapes=[{id:'circle',name:'● Hình tròn'},{id:'square',name:'■ Hình vuông'},{id:'triangle',name:'▲ Hình tam giác'}];
export function GameLab(){
 const [kind,setKind]=useState<Kind>('G01');
 const [chosen,setChosen]=useState<string[]>([]);
 const [order,setOrder]=useState(['3','1','2']);
 const [pairs,setPairs]=useState<Record<string,string>>({});
 const [branch,setBranch]=useState(0);
 const [show,setShow]=useState(false);
 const [result,setResult]=useState('');
 function reset(k:Kind){setKind(k);setChosen([]);setOrder(['3','1','2']);setPairs({});setBranch(0);setShow(false);setResult('')}
 function check(ok:boolean){setResult(ok?'Đã hoàn thành mẫu kỹ thuật!':'Chưa khớp. Bạn có thể thử lại.')}
 return <section className="panel"><h2>Phòng thử nghiệm 6 cơ chế game</h2><p>Dữ liệu hình học và số; không phải học liệu sinh tồn.</p><div className="lab-tabs" role="group" aria-label="Chọn cơ chế game">{keys.map(k=><button className="secondary" key={k} aria-pressed={kind===k} onClick={()=>reset(k)}>{k} · {gameNames[k]}</button>)}</div>
 {kind==='G01'&&<><h3>Câu chuyện hai bước</h3><p>{branch===0?'Bạn Sao tìm vật có ba cạnh.':branch===1?'Bạn Sao tìm vật có bốn cạnh.':'Đã tới đích.'}</p>{branch<2&&<div className="lab-options">{shapes.slice(1).map(s=><button className="secondary" key={s.id} onClick={()=>{if(s.id===(branch===0?'triangle':'square')){setBranch(n=>n+1);setResult(branch===1?'Đã hoàn thành mẫu kỹ thuật!':'Đúng, sang bước tiếp theo.')}else check(false)}}>{s.name}</button>)}</div>}</>}
 {kind==='G02'&&<><h3>Nhận diện hình</h3><p>Chọn tất cả hình có cạnh thẳng.</p><div className="lab-options">{shapes.map(s=><button className="secondary" key={s.id} aria-pressed={chosen.includes(s.id)} onClick={()=>setChosen(v=>toggle(v,s.id))}>{s.name}</button>)}</div><button className="primary" onClick={()=>check(sameSet(['square','triangle'],chosen))}>Kiểm tra</button></>}
 {kind==='G03'&&<><h3>Ghép cặp</h3>{[{id:'a',name:'●'},{id:'b',name:'■'}].map(x=><label key={x.id} className="lab-pair">{x.name}<select aria-label={'Ghép '+x.name} value={pairs[x.id]||''} onChange={e=>setPairs(p=>({...p,[x.id]:e.target.value}))}><option value="">Chọn tên</option><option value="circle">Hình tròn</option><option value="square">Hình vuông</option></select></label>)}<button className="primary" onClick={()=>check(matchPairs({a:'circle',b:'square'},pairs))}>Kiểm tra</button></>}
 {kind==='G04'&&<><h3>Sắp xếp từ bé đến lớn</h3><ol className="lab-order">{order.map((n,i)=><li key={n}><strong>{n}</strong><button className="secondary" disabled={i===0} aria-label={'Đưa '+n+' lên'} onClick={()=>setOrder(v=>move(v,i,-1))}>↑</button><button className="secondary" disabled={i===order.length-1} aria-label={'Đưa '+n+' xuống'} onClick={()=>setOrder(v=>move(v,i,1))}>↓</button></li>)}</ol><button className="primary" onClick={()=>check(sameOrder(['1','2','3'],order))}>Kiểm tra</button></>}
 {kind==='G05'&&<><h3>Chọn đường tới ngôi sao</h3><p>Chọn tuyến có hình tròn rồi ngôi sao.</p><div className="lab-route"><span>A: ● → ★</span><span>B: ■ → ▲</span></div><div className="lab-options"><button className="secondary" onClick={()=>check(true)}>Tuyến A</button><button className="secondary" onClick={()=>check(false)}>Tuyến B</button></div></>}
 {kind==='G06'&&<><h3>Thẻ ôn tập</h3><p>Hình nào có ba cạnh?</p><button className="secondary" onClick={()=>setShow(v=>!v)}>{show?'Ẩn đáp án':'Lật thẻ'}</button>{show&&<p>▲ Hình tam giác.</p>}</>}
 <p className="feedback" role="status" aria-label="Phản hồi game mẫu">{result}</p><button className="quiet" onClick={()=>reset(kind)}>Thử lại</button></section>
}
