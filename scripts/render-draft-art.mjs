import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
const specs={"WATER":[["river","sign","trees","adult"],["river","group","ball","adult"],["pool","adult","vest","sign"],["river","ball","adult","speech"],["flood","umbrella","barrier","map"],["ferry","vest","boat","adult"],["river","speech","adult","phone"],["park","adult","phone","speech"],["river","sign","group","speech"],["river","cloud","water","sign"],["ferry","boat","vest","sign"],["flood","cloud","water","barrier"],["map","pool","trees","adult"],["talk","speech","phone","adult"],["river","sign","map","ball"]],"FIRE":[["school","cloud","adult","speech"],["home","stove","adult","matches"],["home","cloud","phone","adult"],["school","alarm","adult","speech"],["corridor","door","map","adult"],["corridor","barrier","speech","adult"],["corridor","stairs","lift","adult"],["home","matches","book","stove"],["map","door","adult","sign"],["apartment","alarm","map","adult"],["map","barrier","door","speech"],["home","map","speech","adult"],["school","socket","adult","speech"],["school","group","adult","list"],["public","map","door","adult"]],"PERSONAL":[["talk","speech","adult","hand"],["school","speech","adult","group"],["park","gift","speech","adult"],["talk","adult","speech","phone"],["market","adult","sign","phone"],["talk","speech","adult","phone"],["park","group","speech","hand"],["school","adult","speech","phone"],["park","group","hand","speech"],["public","speech","adult","phone"],["school","group","hand","speech"],["talk","gift","speech","adult"],["map","adult","phone","speech"],["school","group","speech","adult"],["public","hand","speech","phone"]],"ROAD":[["street","crossing","adult","traffic"],["intersection","traffic","crossing","adult"],["street","car","group","sign"],["street","helmet","bike","adult"],["map","crossing","adult","sign"],["bus","bus","adult","list"],["street","ball","adult","speech"],["street","car","bike","sign"],["truck","truck","map","adult"],["intersection","bike","traffic","crossing"],["flood","umbrella","car","sign"],["street","truck","crossing","adult"],["intersection","bike","group","traffic"],["works","cone","map","barrier"],["street","traffic","crossing","sign"]]};
const palette={"water-safety":["#D9F2FF","#87C8DD","#508FAF","#17668F"],"fire-safety":["#FDE8D8","#EAB792","#B97551","#9C421D"],"personal-safety":["#E1F4E9","#99CFB6","#5EA68B","#236D58"],"road-safety":["#E9E8FC","#B7BCE0","#8294C1","#484C96"]};
const labels={"sign":"Biển thông tin","trees":"Cây xanh","adult":"Người hỗ trợ","group":"Nhóm bạn","ball":"Đồ chơi","pool":"Hồ bơi","vest":"Áo phao","water":"Mặt nước","boat":"Phương tiện thủy","cloud":"Dấu hiệu môi trường","umbrella":"Thời tiết","barrier":"Vật cản","map":"Sơ đồ","speech":"Lời thoại","phone":"Kênh liên hệ","stove":"Bếp","matches":"Vật cần review","alarm":"Thiết bị báo hiệu","door":"Cửa","stairs":"Cầu thang","lift":"Thang máy","book":"Sách","socket":"Thiết bị điện","list":"Danh sách","hand":"Cử chỉ","gift":"Quà tặng","crossing":"Vạch kẻ","traffic":"Tín hiệu","car":"Ô tô","helmet":"Mũ bảo hiểm","bike":"Xe đạp","bus":"Xe đưa đón","truck":"Xe lớn","cone":"Khu thi công"};
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function icon(name,c){
 const line=(d)=>'<path d="'+d+'" fill="none" stroke="#233A50" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
 const box=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+fill+'" stroke="#233A50" stroke-width="3"/>';
 const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="#233A50" stroke-width="3"/>';
 switch(name){
 case "adult":return circle(40,19,12,"#F6CB9E")+'<path d="M20 68V52q0-20 20-20t20 20v16" fill="'+c+'" stroke="#233A50" stroke-width="3"/>'+line("M27 68v12m26-12v12");
 case "group":return circle(24,25,10,"#F6CB9E")+circle(56,25,10,"#E5B28C")+'<path d="M8 73V54q0-18 16-18t16 18v19M40 73V54q0-18 16-18t16 18v19" fill="'+c+'" stroke="#233A50" stroke-width="3"/>';
 case "speech":return '<path d="M9 12h62v45H38L23 70V57H9Z" fill="#fff" stroke="#233A50" stroke-width="4" stroke-linejoin="round"/>'+line("M22 28h35M22 41h24");
 case "sign":return box(15,8,50,39,"#FFE7A5")+line("M40 47v32M28 78h24M26 22h28M26 33h15");
 case "trees":return line("M40 44v34")+'<path d="M40 7 12 51h56Z" fill="#82C6A3" stroke="#233A50" stroke-width="3"/>';
 case "ball":return circle(40,40,28,"#F5D286")+line("M13 41h54M40 13q-15 28 0 54M40 13q15 28 0 54");
 case "pool":case "water":return '<rect x="7" y="23" width="66" height="42" rx="9" fill="#9DDCF4" stroke="#233A50" stroke-width="3"/>'+line("M13 37q8-8 16 0t16 0t16 0M13 50q8-8 16 0t16 0t16 0");
 case "vest":return '<path d="M25 8 40 23 55 8 70 22v50H10V22Z" fill="#F6B46C" stroke="#233A50" stroke-width="3" stroke-linejoin="round"/>'+line("M40 25v47M12 49h56");
 case "boat":return '<path d="M8 48h64L60 67H22Z" fill="#DCA66C" stroke="#233A50" stroke-width="3"/>'+line("M40 9v38")+'<path d="M40 10 65 40H40Z" fill="#E6F3FA" stroke="#233A50" stroke-width="3"/>';
 case "cloud":return '<path d="M15 47q-13-20 7-27 5-17 24-12 13 3 16 18 17 0 14 20-2 10-18 10H25Z" fill="#CCDCE8" stroke="#233A50" stroke-width="3"/>';
 case "umbrella":return '<path d="M7 39Q40-12 73 39H7Z" fill="'+c+'" stroke="#233A50" stroke-width="3"/>'+line("M40 39v27q0 13 13 9");
 case "barrier":return box(5,24,70,23,"#E7C98E")+line("M13 48v25m54-25v25M15 35h50");
 case "map":return '<path d="M7 14 30 6 51 15 73 6v59l-22 8-21-8-23 8Z" fill="#E7F0DC" stroke="#233A50" stroke-width="3"/>'+line("M30 6v59M51 15v58M17 51l10-20 13 16 18-20");
 case "phone":return box(23,6,34,68,"#DCEAF5")+box(29,15,22,45,"#fff")+circle(40,66,3,"#233A50");
 case "stove":return box(7,17,66,48,"#DCE3EA")+circle(26,36,10,"#F5F8FB")+circle(54,36,10,"#F5F8FB")+line("M15 56h50");
 case "matches":return box(14,17,52,48,"#E8C89A")+line("M25 30h30M25 42h30M25 54h30");
 case "alarm":return '<path d="M17 58h46l-6-9V29q0-18-17-18T23 29v20Z" fill="#F5C98D" stroke="#233A50" stroke-width="3"/>'+circle(40,65,5,"#233A50");
 case "door":return box(17,7,46,66,"#E1C7AC")+circle(53,43,3,"#233A50");
 case "stairs":return '<path d="M7 68h66V15H53v17H33v18H7Z" fill="#D5E3ED" stroke="#233A50" stroke-width="3"/>';
 case "lift":return box(8,8,64,65,"#D7E1E8")+line("M40 12v58M20 32h11m18 0h11");
 case "book":return '<path d="M7 13q20-5 33 7 14-12 33-7v54q-21-5-33 5-14-10-33-5Z" fill="#F5E4B5" stroke="#233A50" stroke-width="3"/>'+line("M40 20v51M17 29h12m22 0h12");
 case "socket":return box(12,13,56,54,"#E0E5EC")+circle(30,40,4,"#233A50")+circle(50,40,4,"#233A50");
 case "list":return box(13,8,54,65,"#fff")+line("M24 24h31M24 39h31M24 54h23");
 case "hand":return '<path d="M26 68 11 43q-4-8 3-11 6-3 14 8V15q0-7 6-7t6 7v20-23q0-7 6-7t6 7v24-18q0-6 6-6t6 6v23q0 21-15 27Z" fill="#F5C9A6" stroke="#233A50" stroke-width="3"/>';
 case "gift":return box(11,28,58,44,"#C6DFE9")+box(7,18,66,13,"#F1D196")+line("M40 18v54M40 17Q8-9 24 14M40 17q32-26 16-3");
 case "crossing":return '<rect x="5" y="15" width="70" height="50" rx="5" fill="#7F8DA0"/>'+[13,25,37,49,61].map(x=>'<rect x="'+x+'" y="21" width="7" height="38" fill="#F5F5ED"/>').join("");
 case "traffic":return box(26,5,28,61,"#536779")+circle(40,17,7,"#E1B7B7")+circle(40,35,7,"#E8D7A9")+circle(40,53,7,"#B9D9C0")+line("M40 66v12");
 case "car":return '<path d="M7 41 19 22h42l12 19v17H7Z" fill="#B5D8E6" stroke="#233A50" stroke-width="3"/>'+line("M20 24l-6 16h52l-6-16")+circle(20,59,8,"#536779")+circle(60,59,8,"#536779");
 case "helmet":return '<path d="M10 48Q10 12 40 12t30 36H10Z" fill="#F4D18C" stroke="#233A50" stroke-width="3"/>'+line("M13 49h54M28 50v15q12 12 24 0V50");
 case "bike":return circle(18,55,15,"#fff")+circle(62,55,15,"#fff")+line("M18 55 33 26 45 55H18M45 55 57 18 65 18M26 26h16M45 55h17");
 case "bus":case "truck":return box(5,20,70,40,name==="bus"?"#BFDCCB":"#E8CDA8")+box(13,27,19,17,"#D8E9F2")+box(40,27,25,17,"#D8E9F2")+circle(19,62,8,"#536779")+circle(61,62,8,"#536779");
 case "cone":return '<path d="M40 9 16 65h48Z" fill="#F1BD83" stroke="#233A50" stroke-width="3"/>'+box(9,65,62,9,"#D6B18A")+line("M27 39h26");
 default:return circle(40,40,26,c);
 }
}
function scenery(layout,p){
 const [sky,ground,mid,accent]=p;
 const tree=(x,y)=>'<path d="M'+x+' '+(y+22)+'v34" stroke="#806A55" stroke-width="7" stroke-linecap="round"/><circle cx="'+x+'" cy="'+y+'" r="26" fill="#8AC5A4"/><circle cx="'+(x-14)+'" cy="'+(y+11)+'" r="18" fill="#A4D3A8"/>';
 const house=(x,y,w=110,h=75)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="#FFF4DD" stroke="#7F91A1" stroke-width="2"/><path d="M'+(x-8)+' '+(y+4)+'l'+(w/2+8)+' -38 '+(w/2+8)+' 38" fill="'+accent+'" stroke="#62768A" stroke-width="2" stroke-linejoin="round"/><rect x="'+(x+w*.43)+'" y="'+(y+h*.46)+'" width="'+(w*.2)+'" height="'+(h*.54)+'" rx="3" fill="#A6C3CD"/><rect x="'+(x+12)+'" y="'+(y+16)+'" width="22" height="24" rx="3" fill="#C5E2EF"/>';
 const room='<rect x="35" y="22" width="650" height="210" rx="17" fill="#FFF8E9" stroke="#B7C7D3" stroke-width="2"/><path d="M35 184h650v48H35Z" fill="#E7DCCB"/><rect x="69" y="42" width="144" height="80" rx="5" fill="#D0E9F6" stroke="#8BA6B5" stroke-width="3"/><path d="M141 42v80M69 82h144" stroke="#8BA6B5" stroke-width="3"/>';
 const hills='<rect width="720" height="250" rx="18" fill="'+sky+'"/><circle cx="620" cy="42" r="26" fill="#FFE4A5"/><path d="M0 140Q120 54 260 125T530 115T720 110V250H0Z" fill="'+ground+'"/><path d="M0 190Q150 145 310 183T720 164V250H0Z" fill="'+mid+'"/>';
 if(layout==="river"||layout==="ferry"||layout==="pool"){
  const pool=layout==="pool"?'<rect x="225" y="106" width="350" height="123" rx="24" fill="#8FD1EA" stroke="#E9F8FC" stroke-width="9"/>':'<path d="M0 199Q170 130 330 170T720 157V250H0Z" fill="#8BCDE7"/>';
  return hills+house(55,93,100,73)+tree(190,109)+tree(656,119)+pool+'<path d="M30 218q22-8 44 0m110-25q35-9 70 0m175 22q30-9 60 0m90-23q27-7 54 0" fill="none" stroke="#E5F7FF" stroke-width="5" stroke-linecap="round"/>'+(layout==="ferry"?'<path d="M324 160h124l-26 27h-70Z" fill="#D8AA74" stroke="#587087" stroke-width="3"/>':'');
 }
 if(["street","intersection","flood","works","bus","truck"].includes(layout)){
  return hills+house(32,82,105,76)+house(172,66,123,92)+house(512,83,126,75)+tree(465,111)+'<rect x="0" y="172" width="720" height="78" fill="#81909F"/><path d="M0 168h720" stroke="#F3E8C8" stroke-width="14"/><path d="M0 210h720" stroke="#F1E3B0" stroke-width="3" stroke-dasharray="28 20"/>'+(layout==="intersection"?'<path d="M306 113h96v137h-96Z" fill="#81909F"/><path d="M312 161h83" stroke="#EDEBE0" stroke-width="8" stroke-dasharray="8 8"/>':'')+(layout==="flood"?'<ellipse cx="455" cy="218" rx="124" ry="23" fill="#A9D5E6" opacity=".8"/>':'')+(layout==="works"?'<path d="M478 176h178v21H478Z" fill="#E3C48E" stroke="#64788A" stroke-width="3"/>':'');
 }
 if(layout==="school"||layout==="corridor"||layout==="home"||layout==="apartment"||layout==="talk"){
  return '<rect width="720" height="250" rx="18" fill="'+sky+'"/>'+room+
   (layout==="school"?'<rect x="285" y="40" width="225" height="78" rx="6" fill="#7DAF9A" stroke="#527568" stroke-width="4"/><rect x="270" y="156" width="242" height="23" rx="5" fill="#B99878"/><path d="M290 179v43m200-43v43" stroke="#7F7469" stroke-width="7"/>':layout==="corridor"||layout==="apartment"?'<path d="M265 22 330 185 35 232M555 22 480 185 685 232" stroke="#C3B6A3" stroke-width="3" fill="none"/><rect x="300" y="45" width="87" height="140" rx="5" fill="#C7DCE6" stroke="#8BA6B5" stroke-width="3"/><rect x="439" y="45" width="87" height="140" rx="5" fill="#D8C4AD" stroke="#9E8976" stroke-width="3"/>':layout==="home"?'<rect x="280" y="130" width="300" height="65" rx="8" fill="#C1D6D9" stroke="#8BA6B5" stroke-width="3"/><rect x="320" y="93" width="120" height="35" rx="5" fill="#B2BEC8"/><path d="M300 196v25m265-25v25" stroke="#8BA6B5" stroke-width="6"/>':'<rect x="284" y="120" width="239" height="27" rx="7" fill="#D8BB91"/><path d="M305 146v66m198-66v66" stroke="#9E856E" stroke-width="7"/><rect x="248" y="145" width="65" height="58" rx="8" fill="'+mid+'"/><rect x="500" y="145" width="65" height="58" rx="8" fill="'+mid+'"/>');
 }
 if(layout==="map")return '<rect width="720" height="250" rx="18" fill="'+sky+'"/><rect x="24" y="20" width="672" height="210" rx="14" fill="#F8F4E4" stroke="#B7C7D3" stroke-width="2"/>'+[["#D8E8CC",80,42,170,78],["#DDEBF6",455,40,178,80],["#F4DDBD",80,151,170,49],["#D7E4E5",455,151,178,49]].map(([c,x,y,w,h])=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+c+'"/>').join("")+'<path d="M250 81h104v89H455M354 81h101M250 176h104" fill="none" stroke="#A6AEB9" stroke-width="16" stroke-linecap="round"/><circle cx="354" cy="127" r="23" fill="#fff" stroke="#A6AEB9" stroke-width="3"/>';
 return hills+house(65,80,130,91)+house(483,85,135,86)+tree(232,100)+tree(450,111)+'<path d="M49 234Q230 162 360 209T690 216" fill="none" stroke="#F5E3BC" stroke-width="23" stroke-linecap="round"/>'+(layout==="market"?'<path d="M266 96h185l-15 40H281Z" fill="#E8BC91" stroke="#7E8C96" stroke-width="3"/><path d="M289 136v75m139-75v75" stroke="#8C8076" stroke-width="5"/>':'');
}
function renderDraftArt(record){
 const [group,n]=record.id.split("-"),spec=specs[group]?.[Number(n)-1],p=palette[record.topic];if(!spec||!p)throw Error("Missing art spec "+record.id);
 const [layout,...props]=spec;
 const cards=props.map((name,i)=>{const x=40+i*240;return '<rect x="'+x+'" y="337" width="218" height="102" rx="15" fill="#fff" stroke="#D5E0E8"/><g transform="translate('+(x+12)+' 346) scale(.92)">'+icon(name,p[2])+'</g><text x="'+(x+94)+'" y="387" font-size="14" font-weight="650" fill="#203454">'+esc(labels[name]||name)+'</text>'}).join("");
 return '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500" role="img" aria-labelledby="title desc"><title id="title">'+esc(record.title)+' — bản thảo</title><desc id="desc">'+esc(record.scene)+'; đây là phác thảo bối cảnh, không dùng để dạy trẻ.</desc><rect width="800" height="500" rx="24" fill="#F5F8FC"/><text x="40" y="30" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="'+p[3]+'">'+esc(record.id+' · CONCEPT ART · '+record.gameKind)+'</text><text x="40" y="62" font-family="system-ui,sans-serif" font-size="25" font-weight="750" fill="#203454">'+esc(record.title)+'</text><g transform="translate(40 76)">'+scenery(layout,p)+'</g><g font-family="system-ui,sans-serif">'+cards+'</g><rect x="40" y="452" width="720" height="30" rx="9" fill="#FFF0D7" stroke="#E6C992"/><text x="400" y="472" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#624218">BẢN THẢO MINH HỌA · CHƯA THẨM ĐỊNH · KHÔNG DÙNG CHO TRẺ</text></svg>\n';
}
const root=new URL('../content/authoring/',import.meta.url),bundle=JSON.parse(await readFile(new URL('scenarios.json',root),'utf8'));
const dir=new URL('art-drafts/',root),write=process.argv.includes('--write');
const manifest={version:1,status:"draft",scope:"concept art only; no instructional asset approval",assets:bundle.scenarios.map(s=>({id:s.art.id,scenarioId:s.id,revision:1,path:"art-drafts/"+s.id+".svg",provenance:"Original procedural vector concept created for this project",rights:"pending_owner_review",review:"pending",altDraft:s.art.altDraft}))};
if(write)await mkdir(dir,{recursive:true});
for(const s of bundle.scenarios){
 const path=new URL(s.id+'.svg',dir),expected=renderDraftArt(s);
 if(write)await writeFile(path,expected);else assert.equal((await readFile(path,'utf8')).replace(/\r\n/g,'\n'),expected,'Art drift '+s.id);
}
const manifestText=JSON.stringify(manifest,null,2)+'\n';
if(write)await writeFile(new URL('asset-manifest.json',root),manifestText);else{
 assert.equal((await readFile(new URL('asset-manifest.json',root),'utf8')).replace(/\r\n/g,'\n'),manifestText);
 assert.deepEqual((await readdir(dir)).sort(),bundle.scenarios.map(s=>s.id+'.svg').sort());
}
console.log('Draft-only concept art '+(write?'generated':'verified')+': '+bundle.scenarios.length+' scenes. Not approved.');
