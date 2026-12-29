import React, { useState } from 'react';
import LabPanel from './LabPanel';
export default function VoltageDivider() {
  const [vin, setVin] = useState(10);
  const [r1, setR1] = useState(9960.7);
  const [r2, setR2] = useState(325.53);
  const v1 = vin*r1/(r1+r2), v2=vin*r2/(r1+r2);
  return <LabPanel title="직렬회로 전압 계산기">
    <div className="note-visual"><svg viewBox="0 0 510 205" role="img" aria-label="직렬 전원과 저항 R1 R2 회로도">
      <g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round">
        <path d="M60 88V44H150 M234 44H286 M370 44H455V168H60V118" />
        <path d="M150 44l8 -10 14 20 14 -20 14 20 14 -20 14 10h6" />
        <path d="M286 44l8 -10 14 20 14 -20 14 20 14 -20 14 10h6" />
        <path d="M43 88h34M50 98h20M43 108h34M50 118h20" />
      </g>
      <circle cx="255" cy="44" r="4" fill="var(--note-accent)"/>
      <g fontSize="16" fill="currentColor" textAnchor="middle">
        <text x="192" y="22">R1</text><text x="328" y="22">R2</text>
        <text x="255" y="193">GND</text>
      </g>
      <g fontSize="16" fill="var(--note-accent)" textAnchor="middle">
        <text x="192" y="83">{v1.toFixed(3)} V</text><text x="328" y="83">{v2.toFixed(3)} V</text>
        <text x="91" y="119">{vin} V</text>
      </g>
    </svg></div>
    <div className="note-controls">
      <label>전원 (V)<input type="number" min="1" max="20" value={vin} onChange={e=>setVin(Math.min(20,Math.max(1,Number(e.target.value)||1)))}/></label>
      <label>R1 (Ω)<input type="number" min="1" max="100000" step="any" value={r1} onChange={e=>setR1(Math.min(100000,Math.max(1,Number(e.target.value)||1)))}/></label>
      <label>R2 (Ω)<input type="number" min="1" max="100000" step="any" value={r2} onChange={e=>setR2(Math.min(100000,Math.max(1,Number(e.target.value)||1)))}/></label>
    </div>
    <p className="note-result" aria-live="polite"><strong>전류: {(vin/(r1+r2)*1000).toFixed(3)} mA</strong> · V1 + V2 = {(v1+v2).toFixed(3)} V</p>
    <small>예제 입력값을 변경할 수 있습니다. 실제 측정 전압이 아니라 옴의 법칙으로 계산한 값입니다.</small>
  </LabPanel>;
}