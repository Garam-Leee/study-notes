import React,{useState} from 'react';
import LabPanel from './LabPanel';
const digits:Record<number,string>={0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',4:'bcfg',5:'acdfg',6:'acdefg',7:'abc',8:'abcdefg',9:'abcdfg'};
const pins:Record<string,number>={a:7,b:6,c:4,d:2,e:1,f:9,g:10};
const segments=[['a',97,44,72,10],['b',170,57,10,62],['c',170,132,10,62],['d',97,195,72,10],['e',86,132,10,62],['f',86,57,10,62],['g',97,120,72,10]] as const;
export default function SevenSegment(){
 const [digit,setDigit]=useState(4);
 const lit=digits[digit];const need=lit.split('').map(s=>pins[s]).sort((a,b)=>a-b);
 return <LabPanel title="7세그먼트 핀 선택">
  <div className="note-buttons note-digit-buttons">{Array.from({length:10},(_,i)=><button type="button" key={i} aria-pressed={digit===i} onClick={()=>setDigit(i)}>{i}</button>)}</div>
  <div className="note-visual"><svg viewBox="0 -10 270 286" role="img" aria-label={'숫자 '+digit+'을 표시하는 7세그먼트 LED'}>
   <rect x="55" y="27" width="156" height="200" rx="9" fill="#20262a"/>
   {segments.map(([id,x,y,w,h])=><rect key={id} x={x} y={y} width={w} height={h} rx="5" fill={lit.includes(id)?'#ff4b47':'#4c565b'}/>)}
   <circle cx="195" cy="207" r="5" fill="#4c565b"/>
   {[10,9,8,7,6,1,2,3,4,5].map((p,i)=>{const top=i<5;const x=65+(i%5)*34;return <g key={p}>
     <rect x={x} y={top?10:226} width="16" height="22" rx="3" fill={[3,8].includes(p)?'#e2ad4f':need.includes(p)?'#2db787':'#85929a'}/>
     <text x={x+8} y={top?8:260} fontSize="12" textAnchor="middle" fill="currentColor">{p}</text>
   </g>;})}
  </svg></div>
  <p className="note-result" aria-live="polite"><strong>숫자 {digit}: {need.join(', ')}번 핀 점등</strong></p>
  <small>초록색 = 켜야 할 세그먼트의 핀, 노란색 = COM(3 또는 8). 공통 애노드/캐소드에 따라 전기적 연결 방향은 달라집니다. 각 세그먼트에 전류 제한 저항을 사용하세요.</small>
 </LabPanel>;
}