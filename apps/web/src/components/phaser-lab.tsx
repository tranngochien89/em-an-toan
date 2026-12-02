'use client';
import { useEffect, useRef, useState } from 'react';
export function PhaserLab(){
 const ref=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(false);
 const [status,setStatus]=useState('Chưa mở');
 const [score,setScore]=useState(0);
 useEffect(()=>{
  if(!active||!ref.current)return;
  let disposed=false; let game:{destroy:(removeCanvas:boolean)=>void}|undefined;
  import('phaser').then(({default:Phaser})=>{
   if(disposed||!ref.current)return;
   game=new Phaser.Game({
    type:Phaser.AUTO,parent:ref.current,width:320,height:180,backgroundColor:'#e5f5ff',
    scene:class LabScene extends Phaser.Scene {create(){
      this.add.text(12,12,'Chạm vào hình tròn',{color:'#243657',fontSize:'17px'});
      const circle=this.add.circle(160,100,35,0xffba55).setInteractive();
      circle.on('pointerdown',()=>{setScore(n=>n+1);circle.setFillStyle(0x4ab7a3)});
    }},
    scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},audio:{noAudio:true}
   });setStatus('Canvas đã tạo');
  }).catch(()=>{if(!disposed)setStatus('Không mở được canvas; dùng nút thay thế.')});
  return ()=>{disposed=true;game?.destroy(true)};
 },[active]);
 return <div><button className="secondary" onClick={()=>{setActive(v=>!v);setStatus(active?'Đã đóng':'Đang mở')}}>{active?'Đóng':'Mở'} Phaser lab</button><div ref={ref} className="canvas-lab" aria-hidden="true"/><button className="secondary" onClick={()=>setScore(n=>n+1)}>Chọn hình tròn bằng bàn phím / nút</button><p role="status">{status} · {score} lượt thử</p></div>;
}
