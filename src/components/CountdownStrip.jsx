import React, { useEffect, useState } from 'react';
import { wedding } from '../wedding.config.js';
import { cinematicPhase } from '../time.js';
import { Icon } from './Icon.jsx';

// Original wedding monogram: two interlaced, angular initials in a gold diamond seal.
export function ABMark({className=''}) {
  return <span className={'ab-mark '+className} aria-label="Aneena and Bibin monogram" role="img">
    <span className="ab-orbit" aria-hidden="true"/><span className="ab-letter ab-a" aria-hidden="true">A</span><span className="ab-letter ab-b" aria-hidden="true">B</span><span className="ab-heart" aria-hidden="true">♥</span><span className="ab-star" aria-hidden="true">✦</span>
  </span>;
}

export default function CountdownStrip({compact=false}) {
  const [now,setNow]=useState(Date.now);
  useEffect(()=>{
    const tick=()=>setNow(Date.now());
    const timer=setInterval(tick,1000);
    document.addEventListener('visibilitychange',tick);
    return()=>{clearInterval(timer);document.removeEventListener('visibilitychange',tick)};
  },[]);
  const {title,married,values,event}=cinematicPhase(now,wedding.events);
  return <div className={'cinematic-clock '+(compact?'clock-compact ':'clock-expanded ')+(married?'clock-forever':'')} data-phase={married?'married':event.id}>
    <ABMark/>
    <div className="clock-body"><div className="clock-title"><Icon name={married?'wedding-rings':'heart'} size={15}/><span>{title}</span></div>
      <div className="clock-digits" role="timer" aria-label={title}>{Object.entries(values).map(([label,value])=><span className="clock-unit" key={label}><strong>{String(value).padStart(2,'0')}</strong><small>{label}</small></span>)}</div>
    </div>
    {!compact&&<span className="clock-sparkle" aria-hidden="true">✦</span>}
  </div>;
}
