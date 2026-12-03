import {parseActivity,type Activity,type RouteGraph} from '@eat/game-engine';
import {parseScenario,type Scenario,type Grade} from '@eat/content-sdk';
// These are fictional neutral activities for adult technical review, not safety lessons.
export const previewStory:Scenario={
 schemaVersion:1,id:'DEMO-002',revision:1,locale:'vi-VN',topic:'road-safety',grade:'primary-early',title:'Chuyến đi thư viện',objective:'Thử câu chuyện phân nhánh trung tính.',gameKind:'G01',status:'draft',start:'start',sources:[],nodes:[
 {id:'start',prompt:'Bạn Sao muốn tìm một câu chuyện về cây cối. Em chọn góc nào?',options:[
 {id:'garden',label:'Góc sách thiên nhiên',feedback:'Góc thiên nhiên có nhiều câu chuyện về cây.',correct:true,next:'garden'},
 {id:'desk',label:'Hỏi cô thủ thư',feedback:'Cô thủ thư gợi ý một cuốn sách về cây.',correct:true,next:'desk'},
 {id:'music',label:'Góc nhạc cụ',feedback:'Hãy tìm góc có sách hoặc hỏi cô thủ thư.',correct:false,next:null}]},
 {id:'garden',prompt:'Em thấy sách về cây xoài. Em muốn làm gì?',options:[{id:'read',label:'Mở sách và đọc',feedback:'Em đã tìm được câu chuyện!',correct:true,next:null},{id:'skip',label:'Tìm một nhạc cụ',feedback:'Nhiệm vụ này là tìm một câu chuyện về cây.',correct:false,next:null}]},
 {id:'desk',prompt:'Cô thủ thư đưa hai cuốn sách. Cuốn nào phù hợp?',options:[{id:'tree',label:'Cây xanh quanh em',feedback:'Em đã tìm được câu chuyện!',correct:true,next:null},{id:'music',label:'Những nhạc cụ',feedback:'Hãy chọn sách nói về cây.',correct:false,next:null}]}
 ]};
const item=(id:string,label:string,icon:string)=>({id,label,icon});
export const activities:Activity[]=[
 {id:'library',kind:'G02',title:'Thám tử trong thư viện',prompt:'Tìm hai vật giúp em đọc sách.',items:[item('book','Cuốn sách','📗'),item('lamp','Đèn đọc sách','💡'),item('ball','Quả bóng','⚽'),item('kite','Chiếc diều','🪁')],answer:['book','lamp'],explanation:'Sách chứa câu chuyện; đèn giúp chiếu sáng trang sách.'},
 {id:'garden',kind:'G03',title:'Khu vườn Bạn Sao',prompt:'Ghép từng hình với tên phù hợp.',items:[item('leaf','Lá cây','🍃'),item('flower','Bông hoa','🌼'),item('fruit','Quả cam','🍊')],targets:[item('orange','Quả cam','🍊'),item('foliage','Lá cây','🍃'),item('bloom','Bông hoa','🌼')],answer:{leaf:'foliage',flower:'bloom',fruit:'orange'},explanation:'Mỗi hình đã được ghép với tên của nó.'},
 {id:'picture',kind:'G04',title:'Xếp một câu chuyện tranh',prompt:'Xếp ba thẻ theo thứ tự: bắt đầu, giữa, kết thúc.',items:[item('end','Khép cuốn sách','📕'),item('middle','Đọc các trang','📖'),item('begin','Mở cuốn sách','📗')],answer:['begin','middle','end'],explanation:'Mở sách, đọc rồi khép sách là trình tự của câu chuyện giả lập.'},
 {id:'map',kind:'G05',title:'Đường đến ngôi sao',prompt:'Trên bản đồ tưởng tượng, tìm tuyến đi qua vườn hoa rồi đến ngôi sao.',items:[item('a','Cổng → Vườn hoa → Ngôi sao','🌼'),item('b','Cổng → Đài phun nước → Ngôi sao','⛲'),item('c','Cổng → Cây táo → Ngôi sao','🍎')],answer:'a',explanation:'Tuyến A đi qua vườn hoa như nhiệm vụ yêu cầu. Đây chỉ là bản đồ tưởng tượng.'},
 {id:'recall',kind:'G06',title:'Thẻ ôn tập thiên nhiên',prompt:'Hình ảnh nào xuất hiện trong thẻ?',reveal:'🌻 Hoa hướng dương',items:[item('sunflower','Hoa hướng dương','🌻'),item('apple','Quả táo','🍎'),item('cloud','Đám mây','☁️')],answer:'sunflower',explanation:'Thẻ ghi nhớ có hình hoa hướng dương.'}
].map(parseActivity);

/** Distinct neutral practice content for each grade. No safety lesson or validated curriculum. */
const storyVariants:Record<Grade,Scenario>={
 'primary-early':previewStory,
 'primary-late':parseScenario({...previewStory,id:'DEMO-003',grade:'primary-late',nodes:[
  {id:'start',prompt:'Bạn Sao cần chọn sách có hình các loài chim cho buổi kể chuyện. Em sẽ tìm bằng cách nào?',options:[
   {id:'garden',label:'Xem mục sách về động vật',feedback:'Mục sách giúp thu hẹp phạm vi tìm kiếm.',correct:true,next:'garden'},
   {id:'desk',label:'Nhờ cô thủ thư tìm theo chủ đề',feedback:'Có thể hỏi người biết cách tìm sách.',correct:true,next:'desk'},
   {id:'music',label:'Chọn bất kỳ cuốn sách có bìa đẹp',feedback:'Bìa đẹp chưa cho biết chủ đề.',correct:false,next:null}]},
  {id:'garden',prompt:'Hai sách có bìa giống nhau. Một cuốn ghi “Các loài chim”, cuốn kia ghi “Cây ăn quả”. Chọn cuốn nào?',options:[{id:'bird',label:'Các loài chim',feedback:'Tên sách khớp mục tiêu.',correct:true,next:null},{id:'fruit',label:'Cây ăn quả',feedback:'Hãy đối chiếu tên sách với chủ đề.',correct:false,next:null}]},
  {id:'desk',prompt:'Cô thủ thư gợi ý hai cuốn. Em cần kiểm tra thông tin nào trước khi chọn?',options:[{id:'topic',label:'Tên và chủ đề cuốn sách',feedback:'Đúng, em đã kiểm tra theo mục tiêu.',correct:true,next:null},{id:'size',label:'Chỉ xem sách nào dày hơn',feedback:'Độ dày không xác định chủ đề.',correct:false,next:null}]}]}),
 'lower-secondary':parseScenario({...previewStory,id:'DEMO-004',grade:'lower-secondary',nodes:[
  {id:'start',prompt:'Nhóm cần tìm tài liệu về cây xanh có tác giả và năm xuất bản để chuẩn bị bài trình bày. Em chọn cách tìm nào?',options:[
   {id:'garden',label:'Tra danh mục theo chủ đề và thông tin xuất bản',feedback:'Tiêu chí rõ giúp lọc tài liệu.',correct:true,next:'garden'},
   {id:'desk',label:'Hỏi thủ thư cách kiểm tra thông tin xuất bản',feedback:'Có thể nhờ hướng dẫn để kiểm chứng.',correct:true,next:'desk'},
   {id:'music',label:'Chọn cuốn có hình bìa bắt mắt nhất',feedback:'Hình bìa không xác nhận tiêu chí.',correct:false,next:null}]},
  {id:'garden',prompt:'Tài liệu A có chủ đề đúng, tên tác giả và năm xuất bản. Tài liệu B chỉ có ảnh bìa, thiếu thông tin. Tài liệu nào đáp ứng tiêu chí đã nêu?',options:[{id:'a',label:'Tài liệu A',feedback:'A đáp ứng tiêu chí đã nêu; vẫn cần đọc và đối chiếu nội dung.',correct:true,next:null},{id:'b',label:'Tài liệu B',feedback:'B thiếu thông tin cần kiểm tra.',correct:false,next:null}]},
  {id:'desk',prompt:'Thủ thư chỉ cách xem trang thông tin xuất bản. Khi trình bày, em nên ghi gì?',options:[{id:'source',label:'Tên sách, tác giả, năm xuất bản đã kiểm tra',feedback:'Thông tin giúp người nghe tìm lại nguồn.',correct:true,next:null},{id:'guess',label:'Tự đoán năm xuất bản nếu chưa thấy',feedback:'Không tự đoán thông tin chưa kiểm tra.',correct:false,next:null}]}]})
};
export const previewStoryForGrade=(grade:Grade)=>storyVariants[grade];
function gradeActivities(grade:Grade):Activity[]{
 if(grade==='primary-early')return activities;
 return activities.map(a=>{
  if(a.kind==='G02')return parseActivity({...a,prompt:grade==='primary-late'?'Tìm hai đồ vật dùng trong trò chơi vận động ngoài trời ở buổi sinh hoạt giả định.':'Nhóm muốn chia đồ vật thành hai nhóm: tài liệu/chiếu sáng và đồ chơi. Chọn đúng nhóm tài liệu/chiếu sáng, không chọn theo màu.',answer:grade==='primary-late'?['ball','kite']:['book','lamp'],explanation:grade==='primary-late'?'Bóng và diều là đồ chơi trong bối cảnh giả định.':'Sách và đèn phù hợp tiêu chí tài liệu/chiếu sáng.'});
  if(a.kind==='G03')return parseActivity({...a,prompt:grade==='primary-late'?'Ghép từng hình với nhóm tên bộ phận: lá, hoa, quả.':'Ghép từng hình với mô tả nhận diện, dựa trên đặc điểm của hình chứ không dựa vào vị trí.',targets:grade==='primary-late'?[item('orange','Nhóm quả',''),item('foliage','Nhóm lá',''),item('bloom','Nhóm hoa','')].map(t=>({...t,icon:'•'})):[item('orange','Hình tròn, có vỏ cam','•'),item('foliage','Hình lá có đường gân','•'),item('bloom','Nhiều cánh quanh nhụy','•')],explanation:'Các cặp khớp tiêu chí mô tả trong nhiệm vụ.'});
  if(a.kind==='G04'){
   const begin=a.items.find(i=>i.id==='begin')!,middle=a.items.find(i=>i.id==='middle')!,end=a.items.find(i=>i.id==='end')!;
   if(grade==='primary-late')return parseActivity({...a,prompt:'Kể lại câu chuyện từ cuối về đầu: khép sách, đọc sách, rồi mở sách.',items:[middle,begin,end],answer:['end','middle','begin'],explanation:'Thứ tự hồi tưởng đảo ngược câu chuyện gốc: khép, đọc, mở.'});
   return parseActivity({...a,prompt:'Trong câu chuyện, Bạn Sao mở sách, đọc, đặt dấu trang rồi khép sách. Xếp bốn thẻ theo thứ tự hồi tưởng từ cuối về đầu.',items:[begin,item('bookmark','Đặt dấu trang','🔖'),end,middle],answer:['end','bookmark','middle','begin'],explanation:'Thứ tự hồi tưởng là khép sách, đặt dấu trang, đọc rồi mở sách.'});
  }
  if(a.kind==='G05')return parseActivity({...a,prompt:grade==='primary-late'?'Đi từ cổng qua đài phun nước rồi đến ngôi sao.':'Đi từ cổng qua vườn hoa, sau đó qua cây táo rồi tới ngôi sao. Hãy kiểm tra đủ hai điểm.',answer:grade==='primary-late'?'b':'a',explanation:grade==='primary-late'?'Tuyến đã đi qua đài phun nước.':'Tuyến đã đi qua hai điểm theo thứ tự yêu cầu. Đây là sơ đồ tưởng tượng.'});
  if(a.kind==='G06')return parseActivity({...a,prompt:grade==='primary-late'?'Quan sát thẻ, úp lại rồi chọn đúng vật vừa thấy.':'Đọc và quan sát thẻ; sau khi úp, chọn đối tượng khớp cả mô tả và hình ảnh.',answer:grade==='primary-late'?'apple':'cloud',reveal:grade==='primary-late'?'Quả táo':'Đám mây — hình bồng bềnh',explanation:grade==='primary-late'?'Thẻ có hình quả táo.':'Thẻ có hình đám mây và mô tả bồng bềnh.'});
  return a;
 });
}
const byGrade:Record<Grade,Activity[]>={'primary-early':activities,'primary-late':gradeActivities('primary-late'),'lower-secondary':gradeActivities('lower-secondary')};
export const activitiesForGrade=(grade:Grade)=>byGrade[grade];
const commonGraph:RouteGraph={nodes:['gate','flowers','fountain','apple','star'],edges:[['gate','flowers'],['gate','fountain'],['gate','apple'],['flowers','star'],['fountain','star'],['apple','star']],start:'gate',goal:'star',checkpoints:['flowers']};
const graphs:Record<Grade,RouteGraph>={'primary-early':commonGraph,'primary-late':{...commonGraph,checkpoints:['fountain']},'lower-secondary':{...commonGraph,edges:[...commonGraph.edges,['flowers','apple'],['fountain','apple']],checkpoints:['flowers','apple']}};
export const previewGraphForGrade=(grade:Grade)=>graphs[grade];
