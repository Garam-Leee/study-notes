import React, { useState } from 'react';
const posts = [{ title:'1주차. 기초 계측기 및 회로 실습', semester:'2026 겨울학기', subject:'디지털공학및실습', date:'2026.12.26', description:'브레드보드의 내부 연결부터 직렬회로 전압 측정, 오실로스코프, 함수발생기와 7세그먼트까지.', tags:['브레드보드','직렬회로','파형','7세그먼트'], path:'2026-winter/digital-engineering/week-01/' }];
export default function StudyFeed(){
 const [subject,setSubject]=useState('전체');
 const [semester,setSemester]=useState('전체');
 const [query,setQuery]=useState('');
 const base=import.meta.env.BASE_URL.replace(/\/$/,'')+'/';
 const filtered=posts.filter(p=>(subject==='전체'||p.subject===subject)&&(semester==='전체'||p.semester===semester)&&[p.title,p.description,p.subject,...p.tags].join(' ').toLowerCase().includes(query.toLowerCase()));
 return <section className="study-feed">
 <p className="feed-intro">수업에서 배운 개념과 실습을 차곡차곡 기록합니다.</p>
 <div className="feed-toolbar"><input aria-label="학습 기록 검색" placeholder="학습 기록 검색" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="학기 선택" value={semester} onChange={e=>setSemester(e.target.value)}><option>전체</option>{[...new Set(posts.map(p=>p.semester))].map(s=><option key={s}>{s}</option>)}</select></div>
 <nav className="feed-tabs" aria-label="과목별 필터">{['전체',...new Set(posts.map(p=>p.subject))].map(s=><button key={s} aria-pressed={subject===s} onClick={()=>setSubject(s)}>{s}</button>)}</nav>
 <p className="feed-count">{filtered.length}개의 기록</p>
 {filtered.map(p=><article className="feed-post" key={p.path}><a className="feed-cover" href={base+p.path} aria-label={p.title}><svg viewBox="0 0 600 180" role="img" aria-label="저항 두 개가 연결된 직렬회로"><g fill="none" stroke="#087f5b" strokeWidth="3" strokeLinejoin="round"><path d="M95 72V40H165l10 -12 16 24 16 -24 16 24 16 -12H355l10 -12 16 24 16 -24 16 24 16 -12H505V140H95V108"/><path d="M76 72H114M84 84H106M76 96H114M84 108H106"/></g><g fill="#087f5b" fontSize="15" textAnchor="middle"><text x="202" y="20">R1</text><text x="392" y="20">R2</text><text x="300" y="165">V = IR</text></g></svg></a><p className="feed-meta">{p.semester} · {p.subject}</p><h2><a href={base+p.path}>{p.title}</a></h2><p>{p.description}</p><div className="feed-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><p className="feed-meta">{p.date}</p></article>)}
 {!filtered.length&&<p>조건에 맞는 기록이 없습니다.</p>}
 </section>
}
