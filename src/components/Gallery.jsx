import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon.jsx';
export default function Gallery({ gallery, interval, onOpen }) {
  const { photos, title, sub } = gallery;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const track = useRef(null);
  const n = photos.length;
  const scrollTo = i => {
    if (!n) return;
    const target = (i + n) % n;
    const node = track.current?.children[target];
    if (node) {
      track.current.scrollTo({ left: node.offsetLeft - track.current.children[0].offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      setIndex(target);
    }
  };
  // Pause auto-advance while the visitor interacts or the device requests reduced motion.
  useEffect(() => {
    if (paused || manual || n < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      scrollTo(index + 1);
    }, interval);
    return () => clearInterval(timer);
  }, [paused, manual, index, n, interval]);
  const syncIndex = () => {
    const el = track.current;
    if (!el || !n) return;
    const first = el.children[0]?.offsetLeft || 0;
    let nearest = 0, min = Infinity;
    Array.from(el.children).forEach((child,i) => { const distance = Math.abs(child.offsetLeft-first-el.scrollLeft); if (distance < min) { min = distance; nearest = i; } });
    setIndex(nearest);
  };
  return <article className="gallery-card reveal" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}}>
    <div className="gallery-heading"><div><p className="eyebrow">{sub}</p><h3>{title}</h3></div>{n>1&&<div className="gallery-actions"><button className="icon-button" aria-label={'Previous '+title+' photo'} onClick={()=>{setManual(true);scrollTo(index-1)}}><Icon name="left"/></button><button className="icon-button" aria-label={'Next '+title+' photo'} onClick={()=>{setManual(true);scrollTo(index+1)}}><Icon name="right"/></button></div>}</div>
    {n ? <><div ref={track} className="gallery-track" onScroll={syncIndex} onTouchStart={()=>setManual(true)} onPointerDown={()=>setManual(true)}>{photos.map((photo,i)=><button key={photo.url} className="gallery-photo" onClick={()=>onOpen(gallery,i)} aria-label={'Enlarge '+title+' photo '+(i+1)}><img loading="lazy" src={photo.url} alt={photo.alt}/></button>)}</div><div className="gallery-bottom"><div className="dots">{photos.map((p,i)=><button key={p.url} onClick={()=>{setManual(true);scrollTo(i)}} className={i===index?'current':''} aria-label={'Show photo '+(i+1)} aria-current={i===index?'true':undefined}/>)}</div>{photos.some(p=>p.sample)&&<span>Illustrative sample photos</span>}{n>1&&<button className="text-button" onClick={()=>setManual(v=>!v)}>{manual?'Resume slides':'Pause slides'}</button>}</div></> : <div className="empty-gallery"><Icon name="heart" size={32}/> Memories coming soon</div>}
  </article>;
}
