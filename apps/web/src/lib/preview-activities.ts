import {parseActivity,type Activity} from '@eat/game-engine';
import type {Scenario} from '@eat/content-sdk';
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
