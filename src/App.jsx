import React, { useEffect, useRef, useState } from 'react';
import { wedding as data } from './wedding.config.js';
import { galleries } from './photos.js';
import { eventPhase, mapsLink, calendarText } from './time.js';
import { Icon } from './components/Icon.jsx';
import Gallery from './components/Gallery.jsx';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/600.css';
import '@fontsource/great-vibes/400.css';

const couple = data.bride + ' & ' + data.groom;
const base = import.meta.env.BASE_URL;
const original = base + 'original-invitation.webp';
const hero = (galleries[0].photos.find(photo=>!photo.sample)||galleries[0].photos[0])?.url || original;
const heroIsSample = !galleries[0].photos.some(photo=>!photo.sample);
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Ornament() { return <div className="ornament" aria-hidden="true"><span/><Icon name="heart" size={15}/><span/></div>; }
function MapButton({query,url,label='Open in Maps'}) { return <a className="outline-button" href={mapsLink(query,url)} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={17}/>{label}</a>; }
function downloadCalendar(event) {
  const blob = new Blob([calendarText(event,couple)], {type:'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob), a=document.createElement('a');
  a.href=url; a.download=event.id+'-aneena-bibin.ics'; document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function Countdown() {
  const [now,setNow] = useState(()=>new Date());
  useEffect(()=>{const id=setInterval(()=>setNow(new Date()),1000);return ()=>clearInterval(id);},[]);
  const {event,married,values}=eventPhase(now,data.events);
  return <section id="countdown" className="countdown section-pad reveal">
    <div className="section-heading"><p className="eyebrow">{married?'Our forever has begun':'Every moment brings us closer'}</p><h2>{married?'Together for a lifetime':event.id==='betrothal'?'Until our betrothal':'Until our wedding'}</h2><Ornament/></div>
    <div className={'counter '+(married?'married':'')}>{Object.entries(values).map(([label,value])=><div className="counter-cell" key={label}><strong>{String(value).padStart(2,'0')}</strong><span>{label}</span></div>)}</div>
    {married ? <p className="small-copy">Our journey began on 17 January 2027.</p> : <><p className="small-copy">{event.day}, {event.dayNumber} {event.month} {event.year} · {event.time} IST</p><button className="rose-button" onClick={()=>downloadCalendar(event)}><Icon name="bell" size={17}/>Set event reminder</button><p className="helper">Opens a calendar event with a reminder one hour before.</p></>}
  </section>;
}
function EventCard({event}) {
  return <article className="event-card reveal">
    <div className="event-date"><span>{event.day}</span><strong>{event.dayNumber}</strong><span>{event.month} {event.year}</span></div>
    <div className="event-content"><h3>{event.title}</h3><div className="event-time"><Icon name="clock" size={18}/>{event.time} IST</div><div className="venue"><Icon name="church" size={24}/><div><h4>{event.venue}</h4>{event.area&&<p>{event.area}</p>}</div></div><div className="event-buttons"><MapButton query={event.mapQuery} url={event.mapUrl}/><button className="outline-button" onClick={()=>downloadCalendar(event)}><Icon name="bell" size={17}/>Add to calendar</button></div>
    {event.reception&&<div className="reception"><p className="eyebrow">Reception</p><h4>{event.reception}</h4><p>{event.receptionArea}</p><MapButton query={event.receptionMapQuery} url={event.receptionMapUrl}/></div>}</div>
  </article>;
}
function Love() {
  const [manual,setManual] = useState(()=>{try{return Number(localStorage.getItem('aneena-bibin-loves'))||0;}catch{return 0;}});
  const [animated,setAnimated]=useState(0);
  const [hearts,setHearts]=useState([]);
  const seq=useRef(0); const timers=useRef(new Set());
  const burst=(amount=1)=>{
    if(reducedMotion())return;
    const h=Array.from({length:amount},()=>({id:++seq.current,x:10+Math.random()*80,delay:Math.random()*.35,scale:.7+Math.random()*.8,drift:-24+Math.random()*48}));
    setHearts(prev=>[...prev.slice(-25),...h]);
    const t=setTimeout(()=>{setHearts(prev=>prev.filter(item=>!h.some(x=>x.id===item.id)));timers.current.delete(t)},2700);
    timers.current.add(t);
  };
  useEffect(()=>{const id=setInterval(()=>{if(document.visibilityState==='visible'){setAnimated(x=>x+1);burst();}},4500);return()=>{clearInterval(id);timers.current.forEach(clearTimeout);timers.current.clear();}},[]);
  const love=()=>{setManual(v=>{const next=v+1;try{localStorage.setItem('aneena-bibin-loves',String(next))}catch{}return next;});burst(7);};
  return <section className="love-section section-pad reveal"><div className="floating-hearts" aria-hidden="true">{hearts.map(h=><span key={h.id} style={{left:h.x+'%',animationDelay:h.delay+'s','--scale':h.scale,'--drift':h.drift+'px'}}>♥</span>)}</div><div className="section-heading"><p className="eyebrow">With lots of love</p><h2>Send a little love</h2><p>Your blessings make our day even more beautiful.</p></div><button className="love-button" onClick={love}><Icon name="heart" size={27}/><strong>{(data.simulatedLoveStart+animated+manual).toLocaleString('en-IN')}</strong><span>Love</span></button><p className="helper">Decorative love count · simulated, not live visitor totals</p></section>;
}
function Lightbox({selection,onClose,onChange}) {
  const close=useRef(null);
  const box=useRef(null);
  useEffect(()=>{
    if(!selection)return;
    const previous=document.activeElement; const before=document.body.style.overflow;
    document.body.style.overflow='hidden'; close.current?.focus();
    const key=e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowLeft')onChange(-1);if(e.key==='ArrowRight')onChange(1);if(e.key==='Tab'){const items=[...box.current.querySelectorAll('button')];const first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};
    window.addEventListener('keydown',key);
    return()=>{document.body.style.overflow=before;window.removeEventListener('keydown',key);previous?.focus()};
  },[!!selection]);
  if(!selection)return null;
  const {gallery,index}=selection,photo=gallery.photos[index];
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label={gallery.title} onClick={onClose}><div ref={box} className="lightbox-inner" onClick={e=>e.stopPropagation()}><button ref={close} className="lightbox-close icon-button" onClick={onClose} aria-label="Close image viewer"><Icon name="close"/></button><img src={photo.url} alt={photo.alt}/><div className="lightbox-bar">{gallery.photos.length>1&&<button className="icon-button" onClick={()=>onChange(-1)} aria-label="Previous photo"><Icon name="left"/></button>}<span>{gallery.title} · {index+1} / {gallery.photos.length}</span>{gallery.photos.length>1&&<button className="icon-button" onClick={()=>onChange(1)} aria-label="Next photo"><Icon name="right"/></button>}</div></div></div>;
}
export default function App() {
  const [opened,setOpened]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [audioError,setAudioError]=useState('');
  const [selection,setSelection]=useState(null);
  const [shared,setShared]=useState('');
  const audio=useRef(null), start=useRef(null);
  const navigatePhoto=delta=>setSelection(prev=>prev?{...prev,index:(prev.index+delta+prev.gallery.photos.length)%prev.gallery.photos.length}:null);
  function play() {
    const el=audio.current;if(!el)return;
    el.volume=data.audioVolume;
    el.play().then(()=>{setPlaying(true);setAudioError('')}).catch(()=>{setPlaying(false);setAudioError('Music could not start. Tap the music button to try again.')});
  }
  const openInvite=()=>{setOpened(true);play();window.scrollTo(0,0);setTimeout(()=>start.current?.focus({preventScroll:true}),100);};
  const toggleMusic=()=>{if(!audio.current)return;if(audio.current.paused)play();else audio.current.pause();};
  useEffect(()=>{
    if(!opened)return;
    if(!('IntersectionObserver'in window)||reducedMotion())return;
    const nodes=document.querySelectorAll('.reveal');nodes.forEach(el=>el.classList.add('will-reveal'));
    const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');ob.unobserve(e.target);}}),{threshold:.12});
    nodes.forEach(el=>ob.observe(el));
    return()=>{ob.disconnect();nodes.forEach(el=>el.classList.remove('will-reveal'))};
  },[opened]);
  async function share() {
    try { if(navigator.share)await navigator.share({title:couple+' | Wedding Invitation',text:'Join us in celebrating our wedding!',url:location.href});else {await navigator.clipboard.writeText(location.href);setShared('Invitation link copied.');} }catch(e){if(e.name!=='AbortError')setShared('Copy this page URL to share the invitation.');}
  }
  return <>
    <audio ref={audio} src={base+data.music} loop preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>{setPlaying(false);if(opened)setAudioError('The music file is unavailable.')}}/>
    {!opened ? <div className="opening" style={{'--hero-image':'url("'+hero+'")'}}><div className="opening-image"/><div className="opening-card"><div className="cover-frame"><div className="monogram"><span>A</span><Icon name="heart" size={15}/><span>B</span></div><p className="eyebrow">You are cordially invited</p><div className="cover-names"><span>{data.bride}</span><i>&</i><span>{data.groom}</span></div><Ornament/><p className="cover-date">9 & 17 January 2027</p><p className="cover-place">Thrissur, Kerala</p><button className="rose-button" onClick={openInvite}><Icon name="mail"/>Open invitation</button><span className="helper">Open with music</span></div></div></div> : <div className="site-content">
      <header className="nav"><a className="wordmark" href="#home">A <Icon name="heart" size={12}/> B</a><nav aria-label="Invitation sections"><a href="#events">Events</a><a href="#countdown">Countdown</a><a href="#memories">Memories</a></nav><button className="nav-share" onClick={share} aria-label="Share invitation"><Icon name="share" size={19}/></button></header>
      <main id="home" ref={start} tabIndex="-1">
        <section className="hero"><div className="hero-content"><p className="eyebrow">Together with our families</p><h1><span>{data.bride}</span><i>&</i><span>{data.groom}</span></h1><Ornament/><p className="hero-invite">We invite you to witness the beginning of our forever.</p><div className="hero-date">9 <span>January</span> 17 <span>January</span><b>2027</b></div><div className="hero-labels"><span>Betrothal</span><span>Marriage</span></div><a className="rose-button" href="#events">Celebrate with us <Icon name="down" size={17}/></a></div><div className="hero-photo"><img src={hero} alt="Illustrative romantic wedding photograph"/><div className="hero-photo-frame"/><span className="photo-caption">{heroIsSample?'Illustrative wedding photo':'Love, faith & forever'}</span></div></section>
        <section className="scripture reveal"><Ornament/><blockquote>“{data.verse}”</blockquote><cite>{data.verseRef}</cite></section>
        <section className="family section-pad reveal"><div className="section-heading"><p className="eyebrow">With our families' blessings</p><h2>Two families, one promise</h2><Ornament/></div><div className="family-grid"><div><h3>{data.bride}</h3><p className="family-role">Daughter of</p><strong>{data.brideParents}</strong><p>{data.brideAddress}</p></div><span className="family-heart"><Icon name="heart" size={24}/></span><div><h3>{data.groom}</h3><p className="family-role">Son of</p><strong>{data.groomParents}</strong><p>{data.groomAddress}</p></div></div><p className="family-invitation">We cordially invite your presence and prayers, together with your family, to grace these joyful occasions.</p></section>
        <section id="events" className="events section-pad"><div className="section-heading reveal"><p className="eyebrow">Save the dates</p><h2>Our special days</h2><Ornament/></div><div className="events-grid">{data.events.map(event=><EventCard key={event.id} event={event}/>)}</div></section>
        <Countdown/>
        <section id="memories" className="memories section-pad"><div className="section-heading reveal"><p className="eyebrow">Moments to cherish</p><h2>Our memories</h2><Ornament/><p>Little moments that become a lifetime of memories.</p></div><div className="galleries">{galleries.map(g=><Gallery key={g.id} gallery={g} interval={data.galleryInterval} onOpen={(gallery,index)=>setSelection({gallery,index})}/>)}</div></section>
        <Love/>
        <section className="closing section-pad reveal"><div className="section-heading"><p className="eyebrow">We can't wait to celebrate with you</p><h2 className="closing-names">{couple}</h2><Ornament/></div><p>Sharing the happiness: {data.sharing}</p><a className="outline-button" href={'tel:'+data.phone}><Icon name="phone" size={17}/>{data.phoneDisplay}</a><div className="closing-actions"><button className="outline-button" onClick={()=>setSelection({gallery:{title:'Original invitation',photos:[{url:original,alt:'Original wedding invitation card'}]},index:0})}>View original card</button><button className="outline-button" onClick={share}><Icon name="share" size={17}/>Share invitation</button></div><p role="status" className="helper">{shared}</p></section>
      </main><footer>Made with love for Aneena & Bibin · January 2027</footer><button className={'music-control '+(playing?'playing':'')} onClick={toggleMusic} aria-label={playing?'Pause background music':'Play background music'} title={playing?'Pause music':'Play music'}><Icon name={playing?'music':'mute'} size={23}/></button>{audioError&&<div className="audio-notice" role="status">{audioError}</div>}
      <Lightbox selection={selection} onClose={()=>setSelection(null)} onChange={navigatePhoto}/>
    </div>}
  </>;
}
