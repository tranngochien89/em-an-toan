/** Neutral, data-only adapter contract. Not a safety-content approval. */
import {sameSet,sameOrder,matchPairs} from './index.ts';
export type Item={id:string;label:string;icon:string};
type Base={id:string;title:string;prompt:string;explanation:string};
export type Activity=
 | (Base&{kind:'G01';items:Item[];answer:string})
 | (Base&{kind:'G02';items:Item[];answer:string[]})
 | (Base&{kind:'G03';items:Item[];targets:Item[];answer:Record<string,string>})
 | (Base&{kind:'G04';items:Item[];answer:string[]})
 | (Base&{kind:'G05';items:Item[];answer:string})
 | (Base&{kind:'G06';items:Item[];answer:string;reveal:string});
export type ActivityResponse=string|string[]|Record<string,string>;
const record=(v:unknown):v is Record<string,unknown>=>typeof v==='object'&&v!==null&&!Array.isArray(v);
const token=(v:unknown):v is string=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(v)&&!['__proto__','constructor','prototype'].includes(v);
const text=(v:unknown):v is string=>typeof v==='string'&&v.trim().length>0&&v.length<=1000;
function requireValue(value:unknown,message:string):asserts value{if(!value)throw new Error(message)}
function items(value:unknown):Item[]{
 requireValue(Array.isArray(value)&&value.length>=2&&value.length<=12,'Activity item count');
 const ids=new Set<string>();
 for(const i of value){requireValue(record(i)&&Object.keys(i).length===3&&token(i.id)&&text(i.label)&&text(i.icon)&&!ids.has(i.id),'Invalid or duplicate item');ids.add(i.id)}
 return value as Item[];
}
export function parseActivity(value:unknown):Activity{
 requireValue(record(value)&&token(value.id)&&text(value.title)&&text(value.prompt)&&text(value.explanation),'Activity metadata');
 const kind=value.kind;
 requireValue(typeof kind==='string'&&['G01','G02','G03','G04','G05','G06'].includes(kind),'Activity kind');
 const keys=['id','title','prompt','explanation','kind','items','answer',...(kind==='G03'?['targets']:kind==='G06'?['reveal']:[])];
 requireValue(Object.keys(value).length===keys.length&&keys.every(k=>Object.hasOwn(value,k)),'Activity fields');
 const all=items(value.items),ids=new Set(all.map(i=>i.id));
 const ans=value.answer;
 if(kind==='G02'||kind==='G04'){
  requireValue(Array.isArray(ans)&&ans.length>0&&new Set(ans).size===ans.length&&ans.every(id=>typeof id==='string'&&ids.has(id)),'Invalid selection/order');
  if(kind==='G04')requireValue(ans.length===all.length,'Order must include all items');
 }else if(kind==='G03'){
  const targets=new Set(items(value.targets).map(i=>i.id));
  requireValue(record(ans)&&Object.keys(ans).length===ids.size&&Object.entries(ans).every(([id,target])=>ids.has(id)&&typeof target==='string'&&targets.has(target)),'Invalid match map');
 }else requireValue(typeof ans==='string'&&ids.has(ans),'Invalid choice');
 if(kind==='G06')requireValue(text(value.reveal),'Invalid reveal');
 return value as Activity;
}
export function evaluateActivity(raw:unknown,response:unknown):boolean{
 const a=parseActivity(raw);
 if(a.kind==='G02'||a.kind==='G04'){
  if(!Array.isArray(response)||!response.every(v=>typeof v==='string'))return false;
  return a.kind==='G02'?sameSet(a.answer,response):sameOrder(a.answer,response);
 }
 if(a.kind==='G03'){
  if(!record(response)||!Object.values(response).every(v=>typeof v==='string'))return false;
  return matchPairs(a.answer,response as Record<string,string>);
 }
 return typeof response==='string'&&response===a.answer;
}
