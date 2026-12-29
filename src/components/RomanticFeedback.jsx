import { useEffect, useRef, useState } from 'react';
import { display } from '../display.config.js';
import { feedbackTarget } from '../romanticFeedback.js';

// One delegated click listener works throughout the cover and every chapter.
// Touch taps use the native click event, avoiding a duplicate touch/click effect.
export default function RomanticFeedback() {
  const [particles,setParticles]=useState([]);
  const [ripples,setRipples]=useState([]);
  const serial=useRef(0);
  const timers=useRef(new Set());
  useEffect(()=>{
    const expire=(callback,ms)=>{
      const timer=setTimeout(()=>{callback();timers.current.delete(timer)},ms);
      timers.current.add(timer);
    };
    const onClick=e=>{
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      const target=e.target instanceof Element?e.target:null;
      const result=feedbackTarget(target,e,display.tapHeartRipples);
      if(result.kind==='none')return;
      if(result.kind==='background'){
        // A drag to select text isn't a decorative tap.
        if(window.getSelection()?.isCollapsed===false)return;
        const ripple={id:++serial.current,x:e.clientX,y:e.clientY};
        setRipples(prev=>[...prev.slice(-14),ripple]);
        expire(()=>setRipples(prev=>prev.filter(r=>r.id!==ripple.id)),1200);
        return;
      }
      // Preserve the existing rose-heart / golden-sparkle button animation.
      const rect=result.element.getBoundingClientRect();
      const x=e.detail>0?e.clientX:rect.left+rect.width/2;
      const y=e.detail>0?e.clientY:rect.top+rect.height/2;
      const batch=Array.from({length:3},(_,i)=>({id:++serial.current,x,y,drift:(i-1)*20,delay:i*.06,size:11+i*2,spark:i===2}));
      setParticles(prev=>[...prev.slice(-24),...batch]);
      expire(()=>setParticles(prev=>prev.filter(p=>!batch.some(b=>b.id===p.id))),900);
    };
    document.addEventListener('click',onClick,true);
    return()=>{document.removeEventListener('click',onClick,true);timers.current.forEach(clearTimeout);timers.current.clear();};
  },[]);
  return <div className="romantic-feedback" aria-hidden="true">
    {particles.map(p=><span key={p.id} className={p.spark?'tap-glimmer':'tap-heart'} style={{left:p.x,top:p.y,'--drift':p.drift+'px','--delay':p.delay+'s','--size':p.size+'px'}}>{p.spark?'✦':'♥'}</span>)}
    {ripples.map(r=><div key={r.id} className="heart-ripple" style={{left:r.x,top:r.y}}>
      <i className="heart-ripple-wave wave-one"/><i className="heart-ripple-wave wave-two"/><i className="heart-ripple-wave wave-three"/>
      <i className="heart-ripple-center">♥</i>
    </div>)}
  </div>;
}
