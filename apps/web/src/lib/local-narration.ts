/** Local Vietnamese voice only; never use remote voice services. */
let generation=0;
export function stopVoice(){
 generation++;
 if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel();
}
export function speakLocal(text:string,onState:(s:string)=>void):void{
 stopVoice();
 if(typeof window==='undefined'||!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){onState('Thiết bị không hỗ trợ đọc; xem văn bản.');return}
 const voice=window.speechSynthesis.getVoices().find(v=>v.localService===true&&/^vi(?:-|_)/i.test(v.lang));
 if(!voice){onState('Chưa có giọng Việt cục bộ. Xem hướng dẫn bằng văn bản.');return}
 const token=generation;
 try{const u=new SpeechSynthesisUtterance(text);u.voice=voice;u.lang='vi-VN';u.rate=.85;u.onend=()=>{if(token===generation)onState('Đã đọc xong.')};u.onerror=()=>{if(token===generation)onState('Đã dừng hoặc không đọc được.')};window.speechSynthesis.speak(u);onState('Đang đọc bằng giọng cục bộ.')}catch{onState('Không đọc được; xem văn bản.')}
}
