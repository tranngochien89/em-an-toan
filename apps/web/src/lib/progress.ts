import {grades,type Grade} from '@eat/content-sdk';
type Progress={grade:Grade;done:string[]};
const KEY='eat-r03-progress-v1';
const defaults=():Progress=>({grade:'primary-early',done:[]});
export function readProgress():Progress {
 try{const p=JSON.parse(localStorage.getItem(KEY)||'null');if(!p||!grades.includes(p.grade)||!Array.isArray(p.done))return defaults();return {grade:p.grade,done:[...new Set<string>(p.done.filter((x:unknown)=>typeof x==='string'&&/^[A-Z]{1,76}-[0-9]{3}@[1-9][0-9]{0,9}$/.test(x)&&Number(x.split('@')[1])<=4294967295))].slice(0,1000)}}catch{return defaults()}
}
export function saveProgress(p:Progress){try{localStorage.setItem(KEY,JSON.stringify(p))}catch{/* storage unavailable */}}
export function clearProgress(){try{localStorage.removeItem(KEY)}catch{/* storage unavailable */}}
