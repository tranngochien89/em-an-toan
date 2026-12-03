'use client';
import {useEffect,useState} from 'react';
import {speakLocal,stopVoice} from '../lib/local-narration';
export function LessonNarration({text}:{text:string}){
 const [message,setMessage]=useState('');
 useEffect(()=>()=>stopVoice(),[]);
 return <div className="lesson-narration"><button className="quiet" onClick={()=>speakLocal(text,setMessage)}>Đọc câu hỏi</button><button className="quiet" onClick={()=>{stopVoice();setMessage('Đã dừng đọc.')}}>Dừng đọc</button><p aria-live="polite" className="voice-status">{message}</p></div>
}
