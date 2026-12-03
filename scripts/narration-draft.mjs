/** Transcript only. No audio generated, recorded, licensed or uploaded. */
export function narrationDraft(s){
 if(s.status!=='draft'||s.releaseBlocked!==true||s.review.expert!==null||s.review.pedagogy!==null||s.review.rights!==null)throw new Error('Draft-only transcript');
 return {scenarioId:s.id,revision:s.revision,locale:'vi-VN',status:'draft',recordingStatus:'not_recorded',rights:'pending',review:'pending',segments:[
  {id:'scene',text:s.scene},{id:'prompt',text:s.questions[0].prompt},
  ...s.questions[0].options.flatMap(o=>[{id:'choice-'+o.id,text:o.label},{id:'feedback-'+o.id,text:o.feedback}])
 ],direction:'Giọng bình tĩnh, rõ, phù hợp nhóm lớp; không tạo âm thanh báo động, không tự thu giọng trẻ, không dùng TTS mạng; chuyên gia duyệt văn bản trước thu âm.'};
}
