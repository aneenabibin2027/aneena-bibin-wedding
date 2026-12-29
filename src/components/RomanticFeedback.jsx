import { useEffect, useRef, useState } from 'react';

// A single delegated listener covers existing and future controls, including
// touch, keyboard activation, carousel navigation and chatbot controls.
export default function RomanticFeedback() {
  const [particles,setParticles]=useState([]);
  const serial=useRef(0);
  const timers=useRef(new Set());
  useEffect(()=>{
    const onClick=e=>{
      const el=e.target instanceof Element?e.target.closest('button, a[href]'):null;
      if(!el||el.matches(':disabled,[aria-disabled="true"],.love-button')||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      const rect=el.getBoundingClientRect();
      const x=e.detail>0?e.clientX:rect.left+rect.width/2;
      const y=e.detail>0?e.clientY:rect.top+rect.height/2;
      const batch=Array.from({length:3},(_,i)=>({id:++serial.current,x,y,drift:(i-1)*20,delay:i*.06,size:11+i*2,spark:i===2}));
      setParticles(prev=>[...prev.slice(-24),...batch]);
      const timer=setTimeout(()=>{setParticles(prev=>prev.filter(p=>!batch.some(b=>b.id===p.id)));timers.current.delete(timer)},900);
      timers.current.add(timer);
    };
    document.addEventListener('click',onClick,true);
    return()=>{document.removeEventListener('click',onClick,true);timers.current.forEach(clearTimeout);timers.current.clear();};
  },[]);
  return <div className="romantic-feedback" aria-hidden="true">{particles.map(p=><span key={p.id} className={p.spark?'tap-glimmer':'tap-heart'} style={{left:p.x,top:p.y,'--drift':p.drift+'px','--delay':p.delay+'s','--size':p.size+'px'}}>{p.spark?'✦':'♥'}</span>)}</div>;
}
