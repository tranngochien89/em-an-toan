'use client';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import type PhaserTypes from 'phaser';
export type Point=Readonly<{id:string;x:number;y:number;active?:boolean}>;
export type SceneAsset=Readonly<{id:string;path:string;width:number;height:number}>;
const base=process.env.NEXT_PUBLIC_EAT_BASE_PATH||'';
/** Canvas owns scenery and visual response; DOM owns semantic controls and shared game state. */
export function WorldRenderer({asset,points=[],children,canvas=true}:{asset:SceneAsset;points?:readonly Point[];children?:ReactNode;canvas?:boolean}){
 const host=useRef<HTMLDivElement>(null),current=useRef(points),[ready,setReady]=useState<string|null>(null),[failed,setFailed]=useState<string|null>(null);
 const url=base+'/'+asset.path;
 useEffect(()=>{current.current=points},[points]);
 useEffect(()=>{
  if(!canvas)return;
  let disposed=false,game:{destroy:(removeCanvas:boolean)=>void}|undefined;
  const timer=window.setTimeout(()=>{if(!disposed)setFailed(asset.id)},10000);
  import('phaser').then(({default:Phaser})=>{
   if(disposed||!host.current)return;
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   const w=asset.width,h=asset.height;
   game=new Phaser.Game({type:Phaser.CANVAS,parent:host.current,width:w,height:h,transparent:false,backgroundColor:'#d5dfba',audio:{noAudio:true},banner:false,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},render:{antialias:true},
    scene:class AdventureWorld extends Phaser.Scene{
     private marks?:PhaserTypes.GameObjects.Graphics;
     private previous:readonly Point[]|undefined;
     preload(){this.load.image('world',url);this.load.on('loaderror',()=>{if(!disposed)setFailed(asset.id)})}
     create(){
      if(!this.textures.exists('world')){if(!disposed)setFailed(asset.id);return}
      this.add.image(w/2,h/2,'world').setDisplaySize(w,h);
      this.marks=this.add.graphics();
      // Subtle ambient movement only; no timer, score, or required animation.
      if(!reduced){const leaf=this.add.ellipse(w*.44,h*.13,10,5,0xffe7a1,.6).setAngle(-24);this.tweens.add({targets:leaf,x:w*.57,y:h*.26,alpha:0,duration:4800,repeat:-1,ease:'Sine.easeInOut'})}
      window.clearTimeout(timer);
      if(!disposed)setReady(asset.id);
     }
     update(){
      const p=current.current;if(!this.marks||p===this.previous)return;this.previous=p;this.marks.clear();
      for(const m of p){if(m.active){this.marks.lineStyle(Math.max(3,asset.width/250),0xffefad,.95);this.marks.strokeCircle(m.x*w/100,m.y*h/100,w*.045)}}
     }
    }
   });
  }).catch(()=>{if(!disposed)setFailed(asset.id)});
  return()=>{disposed=true;window.clearTimeout(timer);game?.destroy(true)};
 },[asset.id,asset.width,asset.height,url,canvas]);
 const usable=canvas&&ready===asset.id&&failed!==asset.id;
 return <div className="u3-stage" data-renderer={usable?'phaser':'dom'} data-scene-asset={asset.id} style={{aspectRatio:asset.width+'/'+asset.height}}>
  <img className="u3-backdrop" src={url} alt="" aria-hidden="true" width={asset.width} height={asset.height} draggable={false}/>
  {canvas&&<div className="u3-canvas" aria-hidden="true" ref={host} data-ready={usable}/>}
  <div className="u3-scene-controls">{children}</div>
 </div>
}
