import {parseScenario} from '../packages/content-sdk/src/index.ts';
// Candidate mappings only. Authoring questions and their individual feedback stay authoritative for review.
// These are proposed text/card fallbacks, not final art or approved safety instructions.
const sequences={
 'WATER-006':['Người lớn giới thiệu chuyến đi đò.','An hỏi về áo phao.','Người lớn giải thích trang bị cần kiểm tra.'],
 'WATER-014':['Minh ở nơi an toàn nhìn thấy sự cố.','Minh báo điều đã quan sát cho người lớn.','Người lớn tiếp nhận thông tin để tổ chức hỗ trợ.'],
 'FIRE-006':['Cô giáo giới thiệu sơ đồ giả định.','An nhận ra vật cản trên hình.','An báo thông tin cho cô giáo.'],
 'FIRE-014':['Giáo viên giới thiệu buổi diễn tập.','Lớp đã có mặt tại điểm tập trung giả định.','Giáo viên kiểm tra nhóm theo kế hoạch.'],
 'PERSONAL-006':['An nghe lời đề nghị giữ kín trong câu chuyện.','An cảm thấy lo lắng.','An tìm người lớn tin cậy để được hỗ trợ.'],
 'PERSONAL-014':['Bạn nói rằng đang lo lắng.','Minh lắng nghe, không yêu cầu kể chi tiết.','Minh đề nghị cùng tìm hỗ trợ phù hợp.'],
 'ROAD-006':['Trường thông báo về chuyến xe đưa đón.','An hỏi người phụ trách về quy trình.','Người phụ trách giải thích cách tham gia theo quy định của trường.'],
 'ROAD-014':['Minh thấy thông báo thi công trong câu chuyện.','Minh hỏi người lớn về tuyến thay đổi.','Người lớn xác nhận phương án phù hợp.']
};
const must=(v,msg)=>{if(!v)throw new Error(msg)};
export function buildRuntimeDraft(s){
 must(s?.status==='draft'&&s.releaseBlocked===true&&Object.values(s.review).every(v=>v===null),'Draft boundary');
 must(Array.isArray(s.questions)&&s.questions.length===1,'Candidate requires one review question');
 const q=s.questions[0],items=q.options.map(o=>({id:o.id,label:o.label})),correct=q.options.filter(o=>o.proposedCorrect);
 must(correct.length===1,'Candidate mapping requires one proposed answer');
 const common={id:s.id,revision:s.revision,locale:s.locale,topic:s.topic,grade:s.grade,title:s.title,objective:s.learningObjective,gameKind:s.gameKind,status:'draft',start:'q1',sources:s.sourceRefs.map(r=>({id:r.id,locator:r.locator}))};
 if(s.gameKind==='G01')return parseScenario({...common,schemaVersion:1,nodes:[{id:'q1',prompt:q.prompt,options:q.options.map(o=>({id:o.id,label:o.label,feedback:o.feedback,correct:o.proposedCorrect,next:null}))}]});
 const chosen=correct[0],baseOptions=[{id:'match',label:'Khớp',feedback:chosen.feedback,correct:true,next:null},{id:'retry',label:'Thử lại',feedback:'Chưa khớp câu hỏi trong tình huống giả định. Xem lại các thẻ và thảo luận cùng người duyệt.',correct:false,next:null}];
 let activity,prompt=q.prompt;
 if(s.gameKind==='G02')activity={kind:'G02',items,answer:[chosen.id]};
 else if(s.gameKind==='G03')activity={kind:'G03',items,targets:[{id:'match',label:'Khớp với câu hỏi'},{id:'other',label:'Không khớp với câu hỏi'}],answer:Object.fromEntries(q.options.map(o=>[o.id,o.proposedCorrect?'match':'other']))};
 else if(s.gameKind==='G04'){
  const story=sequences[s.id];must(story,'Missing scenario-specific story sequence '+s.id);
  const ordered=story.map((label,i)=>({id:'card'+(i+1),label}));
  activity={kind:'G04',items:[ordered[2],ordered[0],ordered[1]],answer:ordered.map(i=>i.id)};
  prompt='Xếp thẻ theo thứ tự câu chuyện đã cho: '+story.join(' ')+' Đây là thứ tự kể chuyện, không phải quy trình ứng phó sự cố thật.';
  baseOptions[0].feedback='Các thẻ khớp thứ tự kể chuyện. Câu hỏi kiến thức và phản hồi riêng vẫn cần thẩm định trong hồ sơ.';
 }else if(s.gameKind==='G05'){
  activity={kind:'G05',items:[{id:'start',label:'Đọc câu hỏi'},...items,{id:'end',label:'Kết thúc bài'}],start:'start',goal:'end',edges:items.flatMap(i=>[['start',i.id],[i.id,'end']]),checkpoints:[chosen.id],answer:['start',chosen.id,'end']};
  prompt=q.prompt+' Chọn nhánh trả lời trong sơ đồ quyết định giả định, không phải chỉ đường thật.';
 }else if(s.gameKind==='G06'){
  activity={kind:'G06',items,answer:chosen.id,reveal:chosen.label};
  prompt='Ôn lại thẻ trong tình huống giả định: '+q.prompt;
 }else throw new Error('Unsupported draft kind');
 return parseScenario({...common,schemaVersion:2,nodes:[{id:'q1',prompt,activity,options:baseOptions}]});
}
