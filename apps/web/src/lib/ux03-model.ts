import type {Grade,Topic} from '@eat/content-sdk';
import type {gameNames} from '@eat/game-engine';
import {scenes,inspectObject,type Discovery} from './ux02-scenes.ts';
export type Companion='star'|'an'|'minh'|'linh';
export type Kind=keyof typeof gameNames;
export const screens=[
 {id:'S01',title:'Chào mừng',description:'Cinematic mở hành trình'},
 {id:'S02',title:'Bạn đồng hành',description:'Chọn nhân vật, không thu thập danh tính'},
 {id:'S03',title:'Chọn nhóm lớp',description:'Ba nhóm tuổi, đổi được bất cứ lúc nào'},
 {id:'S04',title:'Bản đồ thế giới',description:'Một thế giới, bốn nơi đều mở'},
 {id:'S05',title:'Làng ven sông',description:'Khám phá sân khô trong công viên'},
 {id:'S06',title:'Ngôi nhà của em',description:'Quan sát góc đọc sách'},
 {id:'S07',title:'Khu phố thân thiện',description:'Vườn cộng đồng'},
 {id:'S08',title:'Đường đến trường',description:'Sân trường, quan sát trung tính'},
 {id:'S09',title:'Câu chuyện',description:'Hội thoại có lời dẫn cục bộ tùy chọn'},
 {id:'S10',title:'Khám phá vật thể',description:'Chạm vật thể trong cảnh, hỗ trợ bàn phím'},
 {id:'S11',title:'Xưởng trò chơi',description:'Sáu adapter thật; ghép và xếp thẻ'},
 {id:'S12',title:'Lối đi tưởng tượng',description:'Giải đố đồ thị, không phải chỉ dẫn thật'},
 {id:'S13',title:'Bộ sưu tập',description:'Ghi lại vật đã quan sát, không tiền thưởng'},
 {id:'S14',title:'Nhật ký',description:'Ký ức phiên thử theo địa điểm'},
 {id:'S15',title:'Góc người lớn',description:'Học liệu qua cổng, quyền riêng tư, âm thanh và reset'}
] as const;
export type Screen=typeof screens[number]['id'];
export const places=[
 {id:'water-safety',screen:'S05',label:'Làng ven sông',x:23,y:36},
 {id:'fire-safety',screen:'S06',label:'Ngôi nhà của em',x:77,y:36},
 {id:'personal-safety',screen:'S07',label:'Khu phố thân thiện',x:23,y:82},
 {id:'road-safety',screen:'S08',label:'Đường đến trường',x:77,y:82}
] as const satisfies readonly {id:Topic;screen:Screen;label:string;x:number;y:number}[];
export const companions=[{id:'star',label:'Bạn Sao'},{id:'an',label:'An'},{id:'minh',label:'Minh'},{id:'linh',label:'Linh'}] as const;
export const gradeOptions=[{id:'primary-early',label:'Lớp 1–2',desc:'Nhìn tranh · khám phá',character:'an'},{id:'primary-late',label:'Lớp 3–5',desc:'Quan sát · kết nối',character:'minh'},{id:'lower-secondary',label:'Lớp 6–9',desc:'Suy luận · giải đố',character:'linh'}] as const;
export type State=Readonly<{screen:Screen;companion:Companion;grade:Grade|null;region:Topic|null;chapter:0|1;discovery:Discovery;games:readonly Kind[];routeDone:boolean;back:Screen}>;
export type Action=
 |{type:'START'}|{type:'COMPANION';id:Companion}|{type:'GRADE_PAGE'}|{type:'GRADE';id:Grade}|{type:'MAP'}
 |{type:'PLACE';id:Topic}|{type:'STORY'}|{type:'CHAPTER'}|{type:'OBSERVE'}|{type:'DIALOGUE_REPLAY'}|{type:'DIALOGUE_SKIP'}|{type:'INSPECT';id:string}|{type:'REPLAY'}
 |{type:'GAMES'}|{type:'GAME_DONE';id:Kind}|{type:'ROUTE'}|{type:'ROUTE_DONE'}|{type:'COLLECTION'}|{type:'JOURNAL'}
 |{type:'ADULT'}|{type:'BACK'}|{type:'RESET'};
export function initial():State{return {screen:'S01',companion:'star',grade:null,region:null,chapter:0,discovery:{},games:[],routeDone:false,back:'S01'}}
const open=(s:State,screen:Screen):State=>({...s,screen,back:s.screen});
const regionScreen=(s:State)=>places.find(p=>p.id===s.region)?.screen??'S04';
const validGrade=(id:Grade)=>gradeOptions.some(g=>g.id===id);
const validGame=(id:Kind)=>['G01','G02','G03','G04','G05','G06'].includes(id);
export function reduce(s:State,a:Action):State{
 switch(a.type){
 case 'RESET':return initial();
 case 'START':return s.screen==='S01'?open(s,'S02'):s;
 case 'COMPANION':return s.screen==='S02'&&companions.some(c=>c.id===a.id)?{...s,companion:a.id}:s;
 case 'GRADE_PAGE':return ['S02','S04','S15'].includes(s.screen)?open(s,'S03'):s;
 case 'GRADE':return s.screen==='S03'&&validGrade(a.id)?{...s,grade:a.id,region:null,chapter:0}:s;
 case 'MAP':return s.grade?{...open(s,'S04'),region:null,chapter:0}:open(s,'S03');
 case 'PLACE':{const p=places.find(p=>p.id===a.id);return s.screen==='S04'&&s.grade&&p?{...open(s,p.screen),region:p.id,chapter:0}:s}
 case 'STORY':return s.region&&s.screen===regionScreen(s)?{...open(s,'S09'),chapter:0}:s;
 case 'CHAPTER':return s.screen==='S09'?{...s,chapter:1}:s;
 case 'DIALOGUE_REPLAY':return s.screen==='S09'?{...s,chapter:0}:s;
 case 'DIALOGUE_SKIP':return s.screen==='S09'&&s.region?open(s,'S10'):s;
 case 'OBSERVE':return s.screen==='S09'&&s.region?open(s,'S10'):s;
 case 'INSPECT':return s.screen==='S10'&&s.region?{...s,discovery:inspectObject(s.discovery,scenes[s.region],a.id)}:s;
 case 'REPLAY':return s.screen==='S10'&&s.region?{...s,discovery:{...s.discovery,[scenes[s.region].kind]:[]}}:s;
 case 'GAMES':return s.grade?open(s,'S11'):open(s,'S03');
 case 'GAME_DONE':return s.screen==='S11'&&validGame(a.id)&&!s.games.includes(a.id)?{...s,games:[...s.games,a.id]}:s;
 case 'ROUTE':return s.grade==='lower-secondary'&&s.region==='road-safety'&&s.screen==='S08'?open(s,'S12'):s;
 case 'ROUTE_DONE':return s.screen==='S12'?{...s,routeDone:true}:s;
 case 'COLLECTION':return s.grade?open(s,'S13'):open(s,'S03');
 case 'JOURNAL':return s.grade?open(s,'S14'):open(s,'S03');
 case 'ADULT':return s.screen==='S15'?s:open(s,'S15');
 case 'BACK':{
  if(s.screen==='S02')return {...s,screen:'S01'};
  if(s.screen==='S03')return {...s,screen:s.grade?'S04':'S02'};
  if(s.screen==='S09'||s.screen==='S12')return {...s,screen:regionScreen(s),chapter:0};
  if(s.screen==='S10')return {...s,screen:'S09',chapter:0};
  if(s.screen==='S15')return {...s,screen:s.grade?'S04':'S01',region:null,chapter:0};
  return s.grade?{...s,screen:'S04',region:null,chapter:0}:{...s,screen:'S01'};
 }
 }
}
export function reviewState(screen:Screen):State{
 const s=initial(),p=places.find(p=>p.screen===screen);
 // The showroom starts with empty discoveries, never invented completion.
 return {...s,screen,grade:screen==='S01'||screen==='S02'||screen==='S03'?null:screen==='S12'?'lower-secondary':'primary-late',region:p?.id??(['S09','S10','S12'].includes(screen)?'road-safety':null)};
}
