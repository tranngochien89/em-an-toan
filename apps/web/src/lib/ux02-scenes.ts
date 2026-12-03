import type {UxRegion,UxMission} from './ux02-flow.ts';
export type SceneKind='school'|'park'|'home'|'neighborhood';
export type SpriteKind='tree'|'book'|'lamp'|'plant'|'bench'|'kite'|'flower'|'notice'|'bag'|'gazebo'|'clock'|'ball';
export type Hotspot=Readonly<{id:string;label:string;sprite:SpriteKind;x:number;y:number;note:string}>;
export type SceneDefinition=Readonly<{kind:SceneKind;region:UxRegion;mission:UxMission;name:string;intro:string;objects:readonly Hotspot[]}>;
const item=(id:SpriteKind,label:string,x:number,y:number,note:string):Hotspot=>({id,label,sprite:id,x,y,note});
export const scenes:Readonly<Record<UxRegion,SceneDefinition>>={
 'road-safety':{kind:'school',region:'road-safety',mission:'school-observe',name:'Đường đến trường',intro:'An và Minh ghé sân trường vào một buổi sáng. Hãy cùng quan sát những điều quen thuộc.',objects:[item('tree','Cây phượng',19,48,'Cây phượng tỏa bóng mát trên sân.'),item('notice','Bảng thông tin',78,45,'Bảng là nơi viết những thông báo của trường.'),item('bag','Cặp sách',36,77,'Một chiếc cặp có quai và ngăn đựng sách.'),item('bench','Ghế đá',77,79,'Chiếc ghế nằm dưới bóng cây.')]},
 'water-safety':{kind:'park',region:'water-safety',mission:'park-discover',name:'Làng ven sông',intro:'Một góc công viên trên sân khô. Bạn Sao mời em khám phá những vật trong vườn.',objects:[item('tree','Cây xanh',19,64,'Tán lá chuyển động nhẹ trong gió.'),item('bench','Ghế nghỉ',79,64,'Ghế nghỉ nằm trên sân khô.'),item('flower','Bông hoa',36,83,'Hoa có những cánh màu vàng.'),item('kite','Chiếc diều',77,83,'Chiếc diều đang nằm trên bãi cỏ.')]},
 'fire-safety':{kind:'home',region:'fire-safety',mission:'home-observe',name:'Ngôi nhà của em',intro:'Minh đang thu xếp góc đọc sách ở nhà. Cùng quan sát căn phòng và gọi tên các đồ vật.',objects:[item('clock','Đồng hồ',24,29,'Đồng hồ cho biết thời gian.'),item('lamp','Đèn đọc sách',75,40,'Đây là một chiếc đèn đặt trên bàn.'),item('book','Quyển sách',35,72,'Quyển sách có bìa và nhiều trang.'),item('plant','Chậu cây',78,81,'Chậu cây nhỏ có lá xanh.')]},
 'personal-safety':{kind:'neighborhood',region:'personal-safety',mission:'neighborhood-observe',name:'Khu phố thân thiện',intro:'Linh đi dạo trong khu vườn cộng đồng cùng người lớn. Em có thể khám phá cảnh vật trong sân.',objects:[item('gazebo','Nhà chòi',23,44,'Nhà chòi là một góc nghỉ ở khu vườn.'),item('notice','Bảng tin',76,42,'Bảng tin có chỗ để dán thông báo.'),item('ball','Quả bóng',34,79,'Quả bóng có hình tròn.'),item('flower','Bồn hoa',77,80,'Bồn hoa tô điểm cho khu vườn.')]}
};
export function validateScene(scene:SceneDefinition){
 if(!scene.objects.length||scene.objects.length>8||new Set(scene.objects.map(o=>o.id)).size!==scene.objects.length)throw Error('Invalid objects');
 for(const o of scene.objects){if(!/^[a-z-]{1,30}$/.test(o.id)||!o.label.trim()||!o.note.trim()||!Number.isFinite(o.x)||!Number.isFinite(o.y)||o.x<10||o.x>90||o.y<15||o.y>88)throw Error('Invalid hotspot')}
}
export type Discovery=Readonly<Record<string,readonly string[]>>;
export function inspectObject(state:Discovery,scene:SceneDefinition,id:string):Discovery{
 validateScene(scene);
 if(!scene.objects.some(o=>o.id===id))return state;
 const previous=state[scene.kind]||[];
 if(previous.includes(id))return state;
 return {...state,[scene.kind]:[...previous,id]};
}
export function discoveryCount(state:Discovery,scene:SceneDefinition){return scene.objects.filter(o=>(state[scene.kind]||[]).includes(o.id)).length}
export const journalEntries=(state:Discovery)=>Object.values(scenes).filter(s=>discoveryCount(state,s)>0).map(s=>({name:s.name,count:discoveryCount(state,s),total:s.objects.length,labels:s.objects.filter(o=>(state[s.kind]||[]).includes(o.id)).map(o=>o.label)}));
