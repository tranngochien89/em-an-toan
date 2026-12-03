'use client';
import {useEffect,useRef,useState} from 'react';
import type {Item} from '@eat/game-engine';
export function PreviewCanvas({items,onPick}:{items:Item[];onPick:(id:string)=>void}){
 const host=useRef<HTMLDivElement>(null),callback=useRef(onPick);
 const [active,setActive]=useState(false),[status,setStatus]=useState('');
 useEffect(()=>{callback.current=onPick},[onPick]);
 useEffect(()=>{
  if(!active)return;
  let disposed=false,game:{destroy:(removeCanvas:boolean)=>void}|undefined;
  import('phaser').then(({default:Phaser})=>{
   if(disposed||!host.current)return;
   game=new Phaser.Game({type:Phaser.CANVAS,parent:host.current,width:320,height:210,backgroundColor:'#e5f5ed',
    scene:class Hunt extends Phaser.Scene{create(){
     this.add.rectangle(160,105,302,190,0xfff8e8).setStrokeStyle(2,0x97b5a9);
     items.forEach((item,i)=>{
      const x=80+(i%2)*160,y=55+Math.floor(i/2)*100;
      const box=this.add.rectangle(x,y,140,78,0xddebf6).setStrokeStyle(2,0x31516a).setInteractive({useHandCursor:true});
      this.add.text(x,y,item.label,{fontSize:'13px',color:'#203454',wordWrap:{width:126},align:'center'}).setOrigin(.5);
      box.on('pointerdown',()=>callback.current(item.id));
     });
    }},scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},audio:{noAudio:true}});
   setStatus('Đã mở cảnh tương tác 2D.');
  }).catch(()=>{if(!disposed)setStatus('Canvas không khả dụng; dùng các nút bên dưới.')});
  return()=>{disposed=true;game?.destroy(true)};
 },[active,items]);
 return <div><button className="secondary" onClick={()=>{setActive(v=>!v);setStatus(active?'Đã đóng cảnh.':'Đang mở cảnh…')}}>{active?'Đóng':'Mở'} cảnh Phaser 2D</button><div ref={host} className="preview-canvas" aria-hidden="true"/><p aria-live="polite" className="muted">{status}</p></div>
}
