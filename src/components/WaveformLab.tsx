import React, {useState} from 'react';
import LabPanel from './LabPanel';
type Shape='sine'|'square'|'triangle';
const shapes:{value:Shape;label:string}[]=[{value:'sine',label:'정현파'},{value:'square',label:'구형파'},{value:'triangle',label:'삼각파'}];
export default function WaveformLab() {
  const [shape,setShape]=useState<Shape>('sine');
  const [hz,setHz]=useState(60);
  const [vpp,setVpp]=useState(5);
  const points=Array.from({length:601},(_,i)=>{
    const p=(i/600)*0.06*hz;const phase=p%1;
    const value=shape==='sine'?Math.sin(2*Math.PI*p):shape==='square'?(phase<.5?1:-1):1-4*Math.abs(phase-.5);
    return (30+i*.74)+','+(115-value*vpp*8.5);
  }).join(' ');
  return <LabPanel title="파형 시뮬레이터">
    <div className="note-buttons">{shapes.map(s=><button type="button" key={s.value} aria-pressed={shape===s.value} onClick={()=>setShape(s.value)}>{s.label}</button>)}</div>
    <div className="note-visual"><svg viewBox="0 0 505 226" role="img" aria-label="주파수와 진폭을 조절할 수 있는 오실로스코프 모형" style={{background:'#16222b',borderRadius:9}}>
      {Array.from({length:17},(_,i)=><line key={'x'+i} x1={30+i*27.75} x2={30+i*27.75} y1="20" y2="205" stroke="#344b57" strokeDasharray="3 5"/>)}
      {Array.from({length:9},(_,i)=><line key={'y'+i} x1="30" x2="474" y1={25+i*22} y2={25+i*22} stroke="#344b57" strokeDasharray="3 5"/>)}
      <path d="M30 115H474" stroke="#9aabb2" strokeWidth="1" />
      <polyline points={points} fill="none" stroke="#ffde6a" strokeWidth="2.3"/>
      <g fontSize="12" fill="#dcebee"><text x="34" y="15">CH1</text><text x="372" y="217">60 ms →</text></g>
    </svg></div>
    <div className="note-controls">
      <label><span>주파수 <strong>{hz} Hz</strong></span><input type="range" min="10" max="200" step="10" value={hz} onChange={e=>setHz(Number(e.target.value))}/></label>
      <label><span>첨두간 전압 <strong>{vpp} Vpp</strong></span><input type="range" min="1" max="10" value={vpp} onChange={e=>setVpp(Number(e.target.value))}/></label>
    </div>
    <p className="note-result" aria-live="polite">주기 <strong>{(1000/hz).toFixed(2)} ms</strong> · Vmax <strong>+{(vpp/2).toFixed(2)} V</strong> · Vmin <strong>−{(vpp/2).toFixed(2)} V</strong></p>
    <small>Offset=0 V 가정. 시간축은 고정된 60 ms 범위이며 실제 장비의 부하 특성은 반영하지 않습니다.</small>
  </LabPanel>;
}