import {parseScenario,type RichActivity,type Scenario} from '@eat/content-sdk';
// Neutral test data, never included in the approved catalog or stored lesson progress.
const item=(id:string,label:string)=>({id,label});
const fixtures:{title:string;prompt:string;activity:RichActivity}[]=[
 {title:'Chọn hình tròn',prompt:'Chọn hai thẻ hình tròn.',activity:{kind:'G02',items:[item('a','Tròn đỏ'),item('b','Vuông xanh'),item('c','Tròn vàng')],answer:['a','c']}},
 {title:'Ghép màu',prompt:'Ghép mỗi vật với tên màu.',activity:{kind:'G03',items:[item('a','Quả táo đỏ'),item('b','Lá xanh')],targets:[item('green','Xanh'),item('red','Đỏ')],answer:{a:'red',b:'green'}}},
 {title:'Xếp số',prompt:'Xếp số từ nhỏ đến lớn.',activity:{kind:'G04',items:[item('two','2'),item('one','1'),item('three','3')],answer:['one','two','three']}},
 {title:'Bản đồ chữ',prompt:'Đi từ A qua B tới D trong sơ đồ tưởng tượng.',activity:{kind:'G05',items:[item('a','A'),item('b','B'),item('c','C'),item('d','D')],start:'a',goal:'d',edges:[['a','b'],['a','c'],['b','d'],['c','d']],checkpoints:['b'],answer:['a','b','d']}},
 {title:'Nhớ thẻ',prompt:'Lật thẻ, úp lại và chọn từ đã thấy.',activity:{kind:'G06',items:[item('sun','Mặt trời'),item('moon','Mặt trăng')],answer:'sun',reveal:'Mặt trời'}}
];
export const richFixtures:Scenario[]=fixtures.map((f,i)=>parseScenario({schemaVersion:2,id:'DEMO-'+String(i+10).padStart(3,'0'),revision:1,locale:'vi-VN',topic:'road-safety',grade:'primary-early',title:f.title,objective:'Mẫu trung tính kiểm tra schema v2, không phải học liệu an toàn.',gameKind:f.activity.kind,status:'draft',start:'n',sources:[],nodes:[{id:'n',prompt:f.prompt,activity:f.activity,options:[{id:'ok',label:'Đúng',feedback:'Hoàn thành mẫu kỹ thuật.',correct:true,next:null},{id:'retry',label:'Thử lại',feedback:'Chưa khớp; hãy thử lại.',correct:false,next:null}]}]}));
