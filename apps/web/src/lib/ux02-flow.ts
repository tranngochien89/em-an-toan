/** UX02 navigation-only foundation. Never grants lesson approval or writes progress. */
export type UxScreen='S01'|'S02'|'S03'|'S04'|'S05'|'S06'|'S07'|'S08'|'S09'|'S10';
export type UxGrade='primary-early'|'primary-late'|'lower-secondary';
export type UxRegion='water-safety'|'fire-safety'|'personal-safety'|'road-safety';
export type UxMission='school-observe'|'park-discover'|'fictional-route'|'home-observe'|'neighborhood-observe';
export type UxFlow=Readonly<{mode:'adult-preview';screen:UxScreen;grade:UxGrade|null;region:UxRegion|null;mission:UxMission|null;history:readonly UxScreen[]}>;
export type UxEvent=
 | {type:'START'}|{type:'CHANGE_GRADE'}|{type:'CHOOSE_GRADE';grade:UxGrade}|{type:'CONTINUE'}
 | {type:'REGION';region:UxRegion}|{type:'MISSION';mission:UxMission}|{type:'BEGIN'}|{type:'JOURNAL'}
 | {type:'ADULT'}|{type:'MAP'}|{type:'BACK'}|{type:'RESET'};
export const ux02Initial=():UxFlow=>({mode:'adult-preview',screen:'S01',grade:null,region:null,mission:null,history:[]});
const push=(s:UxFlow,screen:UxScreen):UxFlow=>s.screen===screen?s:{...s,screen,history:[...s.history,s.screen]};
export function ux02Transition(s:UxFlow,e:UxEvent):UxFlow{
 switch(e.type){
 case 'RESET':return ux02Initial();
 case 'BACK':{
  const screen=s.history.at(-1);if(!screen)return s;
  return {...s,screen,history:s.history.slice(0,-1),...(['S01','S02','S03'].includes(screen)?{region:null,mission:null}:screen==='S04'?{mission:null}:{})};
 }
 case 'ADULT':return push(s,'S10');
 case 'START':return s.screen==='S01'?push(s,s.grade?'S02':'S03'):s;
 case 'CHANGE_GRADE':return s.screen==='S02'||s.screen==='S10'?push(s,'S03'):s;
 case 'CHOOSE_GRADE':return s.screen==='S03'&&['primary-early','primary-late','lower-secondary'].includes(e.grade)?(s.grade===e.grade?s:{...s,grade:e.grade,region:null,mission:null,history:['S01']}):s;
 case 'CONTINUE':return s.screen==='S03'&&s.grade?{...s,screen:'S02',region:null,mission:null,history:['S01']}:s;
 case 'MAP':return s.grade?{...s,screen:'S02',region:null,mission:null,history:['S01']}:push(s,'S03');
 case 'REGION':return s.screen==='S02'&&s.grade&&['water-safety','fire-safety','personal-safety','road-safety'].includes(e.region)?push({...s,region:e.region,mission:null},'S04'):s;
 case 'MISSION':{
  if(s.screen!=='S04'||!s.grade)return s;
  if(e.mission==='home-observe'&&s.region==='fire-safety')return push({...s,mission:e.mission},'S05');
  if(e.mission==='neighborhood-observe'&&s.region==='personal-safety')return push({...s,mission:e.mission},'S05');
  if(e.mission==='school-observe'&&s.region==='road-safety')return push({...s,mission:e.mission},'S05');
  if(e.mission==='park-discover'&&s.region==='water-safety')return push({...s,mission:e.mission},'S07');
  if(e.mission==='fictional-route'&&s.region==='road-safety'&&s.grade==='lower-secondary')return push({...s,mission:e.mission},'S08');
  return s;
 }
 case 'BEGIN':return s.screen==='S05'&&((s.region==='road-safety'&&s.mission==='school-observe')||(s.region==='fire-safety'&&s.mission==='home-observe')||(s.region==='personal-safety'&&s.mission==='neighborhood-observe'))?push(s,'S06'):s;
 case 'JOURNAL':return ['S02','S06','S07','S08'].includes(s.screen)?push(s,'S09'):s;
 }
}
