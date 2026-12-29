import React, { useState } from 'react';
import LabPanel from './LabPanel';
type Position = { row: number; col: number };
const cols = [...'ABCDEFGHIJ'];
const x = (col: number) => 53 + col * 23 + (col >= 5 ? 26 : 0);
const y = (row: number) => 60 + row * 24;
export default function Breadboard() {
  const [active, setActive] = useState<Position>({ row: 3, col: 1 });
  return <LabPanel title="브레드보드 연결 확인">
    <div className="note-visual"><svg viewBox="0 0 340 300" role="img" aria-label="브레드보드 구조와 내부 전기적 연결">
      <rect x="8" y="8" width="324" height="280" rx="12" fill="#f1efe8" stroke="#ccc8bb" />
      <rect x="160" y="51" width="24" height="220" rx="4" fill="#d3d0c8"/>
      <line x1="20" y1="27" x2="320" y2="27" stroke="#d75858" strokeWidth="3" />
      <line x1="20" y1="278" x2="320" y2="278" stroke="#477aca" strokeWidth="3" />
      {cols.map((c,i)=><text key={c} x={x(i)} y="47" textAnchor="middle" fontSize="11" fill="#3f535e">{c}</text>)}
      {Array.from({length:8},(_,r)=><g key={r}>
        <text x="20" y={y(r)+4} fontSize="11" fill="#475569">{r+1}</text>
        {cols.map((c,i)=>{
          const same = active.row===r && (active.col<5)===(i<5);
          return <circle key={c} cx={x(i)} cy={y(r)} r={same?7.5:5} fill={same?'#178e5b':'#717e82'}
            stroke={same?'#0b6340':'none'} strokeWidth="2" tabIndex={0} role="button"
            aria-label={c+(r+1)+'번 구멍 선택'}
            style={{cursor:'pointer'}} onClick={()=>setActive({row:r,col:i})}
            onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();setActive({row:r,col:i});}}}/>;
        })}
      </g>)}
    </svg></div>
    <p className="note-result" aria-live="polite"><strong>{cols[active.col]}{active.row+1}</strong>과 연결된 구멍: <strong>{active.col<5?'A~E':'F~J'} · {active.row+1}번 줄</strong></p>
    <small>중앙 홈 반대편 구멍과는 연결되지 않음. 전원 레일은 보드마다 분리되어 있을 수 있음.</small>
  </LabPanel>;
}