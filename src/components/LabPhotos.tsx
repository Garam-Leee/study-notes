import React,{useRef,useState} from 'react';
type Photo={file:string;caption:string};
export default function LabPhotos({photos}:{photos:Photo[]}){
 const base=import.meta.env.BASE_URL.replace(/\/$/,'')+'/lab/week-01/';
 const dialog=useRef<HTMLDialogElement>(null);
 const [active,setActive]=useState<Photo|null>(null);
 return <><div className="photo-grid not-content">{photos.map(p=><figure key={p.file}><button type="button" aria-label={p.caption+' 사진 확대'} onClick={()=>{setActive(p);dialog.current?.showModal();}}><img src={base+p.file} alt={p.caption} loading="lazy" decoding="async"/></button><figcaption>{p.caption}</figcaption></figure>)}</div><dialog className="photo-dialog not-content" aria-label="실습 사진 확대 보기" ref={dialog} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}><button type="button" onClick={()=>dialog.current?.close()}>닫기 ×</button>{active&&<><img src={base+active.file} alt={active.caption}/><p>{active.caption}</p></>}</dialog></>;
}