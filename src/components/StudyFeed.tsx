import React, { useState } from 'react';
const posts = [{ title:'1주차. 기초 계측기 및 회로 실습', semester:'2026 겨울학기', subject:'디지털공학및실습', date:'2026.12.26', description:'브레드보드의 내부 연결부터 직렬회로 전압 측정, 오실로스코프, 함수발생기와 7세그먼트까지.', tags:['브레드보드','직렬회로','파형','7세그먼트'], path:'2026-winter/digital-engineering/week-01/' }];
export default function StudyFeed(){
 const [subject,setSubject]=useState('전체');
 const [semester,setSemester]=useState('전체');
 const [query,setQuery]=useState('');
 const base=import.meta.env.BASE_URL.replace(/\/$/,'')+'/';
 const filtered=posts.filter(p=>(subject==='전체'||p.subject===subject)&&(semester==='전체'||p.semester===semester)&&[p.title,p.description,p.subject,...p.tags].join(' ').toLowerCase().includes(query.toLowerCase()));
 return <section className="study-feed not-content">
 <p className="feed-intro">수업에서 배운 개념과 실습을 차곡차곡 기록합니다.</p>
 <div className="feed-toolbar"><input aria-label="학습 기록 검색" placeholder="학습 기록 검색" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="학기 선택" value={semester} onChange={e=>setSemester(e.target.value)}><option>전체</option>{[...new Set(posts.map(p=>p.semester))].map(s=><option key={s}>{s}</option>)}</select></div>
 <nav className="feed-tabs" aria-label="과목별 필터">{['전체',...new Set(posts.map(p=>p.subject))].map(s=><button type="button" key={s} aria-pressed={subject===s} onClick={()=>setSubject(s)}>{s}</button>)}</nav>
 <p className="feed-count" aria-live="polite">{filtered.length}개의 기록</p>
 {filtered.map(p=><article className="feed-post" key={p.path}><a className="feed-cover" href={base+p.path} aria-label={p.title}><img src={base+'lab/week-01/IMG_9378.jpeg'} alt="브레드보드 직렬 저항 실습" loading="lazy"/></a><div className="feed-copy"><p className="feed-meta">{p.semester} · {p.subject}</p><h2><a href={base+p.path}>{p.title}</a></h2><p>{p.description}</p><div className="feed-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><p className="feed-meta">{p.date}</p></div></article>)}
 {!filtered.length&&<p>조건에 맞는 기록이 없습니다.</p>}
 </section>
}
