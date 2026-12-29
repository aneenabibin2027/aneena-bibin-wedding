import React, { useCallback, useEffect, useRef, useState } from 'react';
import { display } from '../display.config.js';
import { totalLove } from '../loveCount.js';
import { Icon } from './Icon.jsx';

const LOCAL='aneena-bibin-loves';
const PENDING='aneena-bibin-shared-pending-v2';
const CACHE='aneena-bibin-shared-total-v2';
const api=display.loveApiUrl.trim().replace(/\/+$/,'');
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback}};
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));}catch{}};
const pendingIds=()=>{const value=read(PENDING,[]);return Array.isArray(value)?value.filter(id=>typeof id==='string'):[]};
const safeCount=value=>Math.max(0,Math.floor(Number(value)||0));
const reduce=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const uuid=()=>globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;

export default function Love({Ornament}) {
  const [now,setNow]=useState(Date.now);
  const [local,setLocal]=useState(()=>safeCount(read(LOCAL,0)));
  const [global,setGlobal]=useState(()=>safeCount(read(CACHE,0)));
  const [remaining,setRemaining]=useState(()=>pendingIds().length);
  const [connected,setConnected]=useState(false);
  const [hearts,setHearts]=useState([]);
  const serial=useRef(0),queue=useRef(pendingIds()),busy=useRef(false),timers=useRef(new Set()),mounted=useRef(true);
  const burst=useCallback((amount=1)=>{
    if(reduce())return;
    const batch=Array.from({length:amount},()=>({id:++serial.current,x:9+Math.random()*82,delay:Math.random()*.2,scale:.65+Math.random()*1.05,drift:-35+Math.random()*70,color:Math.random()>.5?'#c95b83':'#fffaf5'}));
    setHearts(prev=>[...prev.slice(-40),...batch]);
    const timer=setTimeout(()=>{setHearts(prev=>prev.filter(h=>!batch.some(b=>b.id===h.id)));timers.current.delete(timer)},3000);
    timers.current.add(timer);
  },[]);
  const sync=useCallback(async()=>{
    if(!api || busy.current)return;
    busy.current=true;
    // Merge persisted items with in-memory items (including taps during offline mode).
    queue.current=[...new Set([...pendingIds(),...queue.current])];
    const batch=queue.current.slice(0,32);
    try {
      const response=await fetch(api+'/reactions',batch.length?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids:batch}),cache:'no-store'}:{cache:'no-store'});
      if(!response.ok)throw new Error('Sync failed');
      const body=await response.json();
      if(!Number.isSafeInteger(body.total)||body.total<0)throw new Error('Invalid count');
      // Retry requests with the same IDs are idempotent on the server.
      queue.current=[...new Set([...pendingIds(),...queue.current])].filter(id=>!batch.includes(id));
      write(PENDING,queue.current);write(CACHE,body.total);
      if(mounted.current){setGlobal(body.total);setRemaining(queue.current.length);setConnected(true);}
    }catch{if(mounted.current)setConnected(false);}
    finally{busy.current=false;}
  },[]);
  useEffect(()=>{
    mounted.current=true;
    const tick=setInterval(()=>{setNow(Date.now());if(document.visibilityState==='visible')burst(1)},1000);
    const refresh=()=>{setNow(Date.now());if(api)sync();};
    const handleStorage=e=>{if(e.key===LOCAL)setLocal(safeCount(read(LOCAL,0)));if(e.key===CACHE)setGlobal(safeCount(read(CACHE,0)));if(e.key===PENDING){queue.current=pendingIds();setRemaining(queue.current.length);}};
    window.addEventListener('storage',handleStorage);
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('online',refresh);
    if(api)sync();
    const poll=api?setInterval(()=>{if(document.visibilityState==='visible')sync()},Math.max(4000,display.loveSyncInterval)):null;
    return()=>{mounted.current=false;clearInterval(tick);clearInterval(poll);timers.current.forEach(clearTimeout);timers.current.clear();window.removeEventListener('storage',handleStorage);document.removeEventListener('visibilitychange',refresh);window.removeEventListener('online',refresh);};
  },[burst,sync]);
  function tap() {
    if(api){
      queue.current=[...new Set([...pendingIds(),...queue.current]),uuid()];
      write(PENDING,queue.current);setRemaining(queue.current.length);sync();
    }else{
      const next=Math.max(local,safeCount(read(LOCAL,0)))+1;write(LOCAL,next);setLocal(next);
    }
    burst(9);
  }
  const total=totalLove(display.loveStartAt,now,api?global+remaining:local);
  return <section id="love" data-page-title="With lots of love" className="love-section section-pad book-page reveal"><div className="chapter-art" data-art="love" aria-hidden="true"/><div className="floating-hearts" aria-hidden="true">{hearts.map(h=><span key={h.id} style={{left:h.x+'%',color:h.color,animationDelay:h.delay+'s','--scale':h.scale,'--drift':h.drift+'px'}}>♥</span>)}</div><div className="page-paper love-content"><div className="section-heading"><p className="eyebrow">With lots of love</p><h2>Love keeps growing</h2><Ornament/><p>Every second, a little more love. Send your own heart to Aneena & Bibin.</p></div><button className="love-button" onClick={tap} aria-label="Send one love reaction"><Icon name="heart" size={31}/><strong>{total.toLocaleString('en-IN')}</strong><span>Love</span></button><p className="helper">{api?(connected?'Animated time-based love + shared guest taps': 'Animated love + cached guest taps · syncing when online'):'Animated time-based love + your device’s taps'}</p></div></section>;
}
