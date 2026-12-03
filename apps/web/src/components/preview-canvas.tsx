'use client';
import {useEffect,useRef,useState} from 'react';
import type PhaserTypes from 'phaser';
import type {Item} from '@eat/game-engine';
export function PreviewCanvas({items,selected,onPick}:{items:Item[];selected:string[];onPick:(id:string)=>void}){
 const host=useRef<HTMLDivElement>(null),callback=useRef(onPick),selection=useRef(selected);
 const [active,setActive]=useState(false),[status,setStatus]=useState('');
 useEffect(()=>{callback.current=onPick},[onPick]);useEffect(()=>{selection.current=selected},[selected]);
 useEffect(()=>{
  if(!active)return;
  let disposed=false,game:{destroy:(removeCanvas:boolean)=>void}|undefined;
  import('phaser').then(({default:Phaser})=>{
   if(disposed||!host.current)return;
   game=new Phaser.Game({type:Phaser.CANVAS,parent:host.current,width:420,height:245,backgroundColor:'#f8edd4',
    scene:class Hunt extends Phaser.Scene{
     private controls:{id:string;box:PhaserTypes.GameObjects.Rectangle;mark:PhaserTypes.GameObjects.Text}[]=[];
     create(){
      const g=this.add.graphics();
      g.fillStyle(0xd9ba90);g.fillRect(0,180,420,65);g.fillStyle(0xc5e9f6);g.fillRoundedRect(166,12,88,91,9);
      g.fillStyle(0xac8264);g.fillRoundedRect(8,12,145,151,8);g.fillRoundedRect(267,12,145,151,8);
      for(const start of [20,279])for(let r=0;r<3;r++)for(let n=0;n<7;n++){g.fillStyle([0xb3d7a9,0xe5b97f,0xaacbe3,0xe2a8a1][(r+n)%4]!);g.fillRoundedRect(start+n*17,23+r*45,13,31-(n%3)*3,2)}
      g.fillStyle(0xad8162);g.fillRoundedRect(30,168,360,13,4);
      items.forEach((item,i)=>{
       const x=105+(i%2)*210,y=67+Math.floor(i/2)*111;
       const box=this.add.rectangle(x,y,184,91,0xfff9e9).setStrokeStyle(2,0x31516a).setInteractive({useHandCursor:true});
       const art=this.add.graphics();
       art.lineStyle(3,0x263b52);
       if(item.id==='book'){art.fillStyle(0x74b89d);art.fillRoundedRect(x-22,y-31,44,33,4);art.strokeRoundedRect(x-22,y-31,44,33,4);art.lineBetween(x,y-30,x,y+1)}
       else if(item.id==='lamp'){art.fillStyle(0xf9d06e);art.fillTriangle(x-22,y-6,x+22,y-6,x,y-35);art.lineBetween(x,y-5,x,y+6);art.lineBetween(x-14,y+6,x+14,y+6)}
       else if(item.id==='ball'){art.fillStyle(0xf3c98c);art.fillCircle(x,y-13,18);art.strokeCircle(x,y-13,18);art.lineBetween(x-18,y-13,x+18,y-13)}
       else if(item.id==='kite'){art.fillStyle(0xe6a2a0);art.fillTriangle(x,y-34,x-21,y-13,x,y+7);art.fillStyle(0xf6d27f);art.fillTriangle(x,y-34,x+21,y-13,x,y+7)}
       this.add.text(x,y+25,item.label,{fontSize:'13px',color:'#203454',align:'center'}).setOrigin(.5);
       const mark=this.add.text(x+69,y-35,'✓',{fontSize:'18px',color:'#165948'}).setVisible(false);
       this.controls.push({id:item.id,box,mark});box.on('pointerdown',()=>callback.current(item.id));
      });
      if(!disposed)setStatus('Đã mở cảnh tương tác 2D.');
     }
     update(){for(const c of this.controls){const on=selection.current.includes(c.id);c.box.setStrokeStyle(on?4:2,on?0x165948:0x31516a);c.mark.setVisible(on)}}
    },scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},audio:{noAudio:true}});
  }).catch(()=>{if(!disposed)setStatus('Canvas không khả dụng; dùng cảnh minh họa và nút phía trên.')});
  return()=>{disposed=true;game?.destroy(true)};
 },[active,items]);
 return <div className="canvas-tools"><button className="quiet" onClick={()=>{setActive(v=>!v);setStatus(active?'Đã đóng cảnh.':'Đang mở cảnh…')}}>{active?'Đóng':'Mở'} cảnh Phaser 2D</button><div ref={host} className="preview-canvas" aria-hidden="true"/><p aria-live="polite" className="muted">{status}</p></div>
}
