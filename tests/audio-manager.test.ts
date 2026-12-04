import {test} from 'node:test';
import assert from 'node:assert/strict';
import {AudioManager, type LocalSpeechPlatform, type LocalUtterance, type LocalVoice} from '../apps/web/src/lib/audio-manager.ts';

function platform(voices: LocalVoice[] = [{lang:'vi-VN',localService:true}]): {adapter:LocalSpeechPlatform; utterances:LocalUtterance[]; calls:{cancel:number;speak:number}} {
 const utterances:LocalUtterance[]=[],calls={cancel:0,speak:0};
 return {utterances,calls,adapter:{getVoices:()=>voices,createUtterance:()=>{const u:LocalUtterance={voice:null,lang:'',rate:1,onend:null,onerror:null};utterances.push(u);return u},speak:()=>{calls.speak++},cancel:()=>{calls.cancel++}}};
}

test('audio starts only when explicitly requested and selects a local Vietnamese voice',()=>{
 const p=platform([{lang:'en-US',localService:true},{lang:'vi-VN',localService:false},{lang:'vi_VN',localService:true}]),manager=new AudioManager(p.adapter),states:string[]=[];
 assert.equal(p.calls.speak,0);
 manager.speakLocal('  Xin chào em.  ',s=>states.push(s));
 assert.equal(p.calls.speak,1);assert.equal(p.calls.cancel,1);assert.equal(p.utterances[0].voice?.lang,'vi_VN');assert.equal(p.utterances[0].lang,'vi-VN');assert.equal(p.utterances[0].rate,.85);assert.deepEqual(states,['Đang đọc bằng giọng Việt cục bộ.']);
});

test('missing local Vietnamese voice fails safely and preserves visible text guidance',()=>{
 const p=platform([{lang:'vi-VN',localService:false},{lang:'en-US',localService:true}]),manager=new AudioManager(p.adapter),states:string[]=[];
 manager.speakLocal('Nội dung vẫn hiển thị.',s=>states.push(s));
 assert.equal(p.calls.speak,0);assert.deepEqual(states,['Chưa có giọng Việt cục bộ. Xem hướng dẫn bằng văn bản.']);
});

test('stop cancels speech and suppresses stale completion callbacks',()=>{
 const p=platform(),manager=new AudioManager(p.adapter),states:string[]=[];
 manager.speakLocal('Câu một.',s=>states.push(s));const oldEnd=p.utterances[0].onend;
 manager.stop();oldEnd?.();
 assert.equal(p.calls.cancel,2);assert.deepEqual(states,['Đang đọc bằng giọng Việt cục bộ.']);
});

test('new playback cancels the prior utterance and unsupported platform uses text fallback',()=>{
 const p=platform(),manager=new AudioManager(p.adapter),states:string[]=[];
 manager.speakLocal('Trước.',s=>states.push(s));manager.speakLocal('Sau.',s=>states.push(s));
 assert.equal(p.calls.cancel,2);assert.equal(p.calls.speak,2);
 new AudioManager(null).speakLocal('Đoạn chữ.',s=>states.push(s));
 assert.equal(states.at(-1),'Thiết bị không hỗ trợ đọc; xem hướng dẫn bằng văn bản.');
});

test('disposed manager cannot restart speech and disposal is idempotent',()=>{
 const p=platform(),manager=new AudioManager(p.adapter),states:string[]=[];
 manager.dispose();manager.dispose();manager.speakLocal('Không tự đọc.',s=>states.push(s));
 assert.equal(p.calls.cancel,1);assert.equal(p.calls.speak,0);assert.deepEqual(states,['Đã dừng đọc. Xem hướng dẫn bằng văn bản.']);
});
