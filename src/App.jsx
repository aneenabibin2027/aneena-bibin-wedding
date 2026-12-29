import React, { useEffect, useRef, useState } from 'react';
import { wedding as data } from './wedding.config.js';
import { display } from './display.config.js';
import illustration from './assets/art/wedding-illustration.webp';
import Love from './components/Love.jsx';
import EventDate from './components/EventDate.jsx';
import RomanticFeedback from './components/RomanticFeedback.jsx';
import WeddingChat from './components/WeddingChat.jsx';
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
const hero = !display.hidePhotos ? (galleries[0].photos.find(photo=>!photo.sample)||galleries[0].photos[0])?.url : null;
const heroIsSample = !galleries[0].photos.some(photo=>!photo.sample);
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Ornament() { return <div className="ornament" aria-hidden="true"><span/><Icon name="heart" size={15}/><span/></div>; }
function MapButton({query,url,label='Open in Maps'}) { return <a className="outline-button" href={mapsLink(query,url)} target="_blank" rel="noopener noreferrer"><Icon name="map-heart" size={21}/>{label}</a>; }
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
  return <section id="countdown" data-page-title="Countdown" className="countdown section-pad book-page reveal"><div className="page-paper">
    <div className="section-heading"><p className="eyebrow">{married?'Our forever has begun':'Every moment brings us closer'}</p><h2>{married?'Together for a lifetime':event.id==='betrothal'?'Until our betrothal':'Until our wedding'}</h2><Ornament/></div>
    <div className={'counter '+(married?'married':'')}>{Object.entries(values).map(([label,value])=><div className="counter-cell" key={label}><strong>{String(value).padStart(2,'0')}</strong><span>{label}</span></div>)}</div>
    {married ? <p className="small-copy">Our journey began on 17 January 2027.</p> : <><p className="small-copy">{event.day}, {event.dayNumber} {event.month} {event.year} · {event.time} IST</p><button className="rose-button" onClick={()=>downloadCalendar(event)}><Icon name="calendar-bell" size={21}/>Set event reminder</button><p className="helper">Opens a calendar event with a reminder one hour before.</p></>}
  </div></section>;
}
function EventCard({event}) {
  const betrothal=event.id==='betrothal';
  return <article className={`event-card ceremony-card reveal ${betrothal?'ceremony-promise':'ceremony-chapel'}`}>
    <header className="ceremony-header"><h3>{event.title}</h3></header>
    <EventDate event={event}/>
    <div className="event-content">
      <div className="event-time"><Icon name="clock" size={20}/><span>{event.time} <small>IST</small></span></div>
      <div className="venue"><div className="venue-icon"><Icon name="church" size={24}/></div><div><h4>{event.venue}</h4>{event.area&&<p>{event.area}</p>}</div></div>
      <div className="event-buttons"><MapButton query={event.mapQuery} url={event.mapUrl}/><button className="outline-button" title="Calendar event with a one-hour reminder" onClick={()=>downloadCalendar(event)}><Icon name="calendar-heart" size={21}/>Add to calendar</button></div>
      {event.reception&&<div className="reception"><div className="reception-heading"><div className="venue-icon"><Icon name="reception" size={23}/></div><div><p className="eyebrow">Reception</p><h4>{event.reception}</h4><p>{event.receptionArea}</p></div></div><MapButton query={event.receptionMapQuery} url={event.receptionMapUrl}/></div>}
    </div>
  </article>;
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
function Name({value}) {
  // Use a distinct, literal uppercase A/B instead of a lowercase-looking script initial.
  return <span className="proper-name"><span className="capital-letter">{value[0].toUpperCase()}</span>{value.slice(1)}</span>;
}
function HeartRain() {
  if(!display.heartRain)return null;
  return <div className="heart-rain" aria-hidden="true">{Array.from({length:26},(_,i)=><span key={i} style={{'--x':((i*37+13)%100)+'%','--delay':-(i*1.43)%13+'s','--duration':(8+(i%7)*1.1)+'s','--size':(12+(i*7)%23)+'px','--drift':((i%2?1:-1)*(18+i%6*8))+'px',color:i%3===0?'#fffdf8':i%3===1?'#d97e9d':'#f7b9ca'}}>♥</span>)}</div>;
}
function Opening({onOpen}) {
  return <div className="storybook-opening">
    <HeartRain/>
    <div className="cover-spread">
      <div className="cover-art"><img src={illustration} alt="Storybook illustration of a bride and groom dancing amid pink roses"/><div className="art-glow" aria-hidden="true"/><div className="art-border"/><span className="art-caption">A beautiful beginning</span></div>
      <div className="opening-card"><div className="cover-frame">
        <div className="monogram"><span>A</span><Icon name="heart" size={15}/><span>B</span></div>
        <p className="eyebrow">Together with our families</p>
        <p className="invite-prelude">You are cordially invited</p>
        <div className="cover-names"><Name value={data.bride}/><i>&</i><Name value={data.groom}/></div>
        <Ornament/><p className="cover-date">9 & 17 January 2027</p><p className="cover-place">Thrissur, Kerala</p>
        <button className="rose-button" onClick={onOpen}><Icon name="mail" size={20}/>Open invitation</button><span className="helper">Open with music</span>
      </div></div>
    </div>
  </div>;
}
function BookChrome({onChat,chatOpen,playing,onMusic}) {
  const [reader,setReader]=useState({progress:0,index:0,total:1,title:'Invitation'});
  const pages=()=>[...document.querySelectorAll('main .book-page')];
  useEffect(()=>{
    let frame=0;
    const measure=()=>{
      frame=0;
      const list=pages(),max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
      const progress=max?Math.min(100,Math.max(0,window.scrollY/max*100)):0;
      const line=Math.min(window.innerHeight*.40,310);
      let index=0;
      list.forEach((page,i)=>{if(page.getBoundingClientRect().top<=line)index=i;});
      if(progress>=99.7)index=Math.max(0,list.length-1);
      const next={progress,index,total:list.length,title:list[index]?.dataset.pageTitle||'Invitation'};
      setReader(prev=>Math.abs(prev.progress-progress)<.03&&prev.index===index&&prev.total===list.length?prev:next);
    };
    const update=()=>{if(!frame)frame=requestAnimationFrame(measure);};
    measure();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
    const resizeObserver='ResizeObserver'in window?new ResizeObserver(update):null;
    resizeObserver?.observe(document.documentElement);
    return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);resizeObserver?.disconnect();cancelAnimationFrame(frame);};
  },[]);
  const goTop=()=>window.scrollTo({top:0,behavior:reducedMotion()?'instant':'smooth'});
  const nextPage=()=>{const list=pages();list[Math.min(reader.index+1,list.length-1)]?.scrollIntoView({behavior:reducedMotion()?'instant':'smooth',block:'start'});};
  return <>
    <div className="gold-progress" role="progressbar" aria-label="Invitation reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(reader.progress)} style={{'--reading-progress':reader.progress+'%'}}><div className="gold-progress-fill" style={{width:reader.progress+'%'}}><span className="gold-progress-glimmer"/></div><span className="gold-progress-sparkle" aria-hidden="true"><span/><i>♥</i></span></div>
    <div className="book-rail" aria-hidden="true"><span className="rail-fill" style={{height:reader.progress+'%'}}/><span className="rail-gem" style={{top:reader.progress+'%'}}/></div>
    <div className="book-controls">
      <div className="chapter-indicator"><strong>{reader.index+1}/{reader.total}</strong><span>{reader.title}</span></div>
      <button className="page-control" aria-label="Back to top" title="Back to top" onClick={goTop}><Icon name="up" size={21}/></button>
      <button className={'page-control next-page '+(reader.index<reader.total-1?'bounce':'')} aria-label="Scroll to next page" title="Next page" disabled={reader.index>=reader.total-1} onClick={nextPage}><Icon name="down" size={21}/></button>
    </div>
    <div className="guest-controls"><button className={'page-control music-toggle '+(playing?'is-playing':'')} onClick={onMusic} aria-label={playing?'Pause background music':'Play background music'} title={playing?'Pause music':'Play music'}><Icon name={playing?'music':'mute'} size={21}/></button><button className="chat-launch" onClick={onChat} aria-label={chatOpen?'Close wedding assistant':'Open wedding assistant'} aria-expanded={chatOpen} title="Wedding assistant"><Icon name={chatOpen?'close':'chat'} size={23}/><span>{chatOpen?'Close':'Ask & wish'}</span></button></div>
  </>;
}
export default function App() {
  const [opened,setOpened]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [audioError,setAudioError]=useState('');
  const [selection,setSelection]=useState(null);
  const [shared,setShared]=useState('');
  const [chatOpen,setChatOpen]=useState(false);
  const [chatMode,setChatMode]=useState('chat');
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
    document.documentElement.classList.toggle('book-reading',display.bookMode);
    if(!('IntersectionObserver'in window)||reducedMotion())return()=>document.documentElement.classList.remove('book-reading');
    const nodes=document.querySelectorAll('.book-page, .event-card, .gallery-card');
    nodes.forEach(el=>el.classList.add('will-reveal'));
    const ob=new IntersectionObserver(entries=>entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('is-visible');ob.unobserve(e.target);}
    }),{threshold:.10});
    nodes.forEach(el=>ob.observe(el));
    return()=>{ob.disconnect();nodes.forEach(el=>el.classList.remove('will-reveal'));document.documentElement.classList.remove('book-reading')};
  },[opened]);
  async function share() {
    const url=new URL(location.href);url.hash='';
    try { if(navigator.share)await navigator.share({title:couple+' | Wedding Invitation',text:'Join us in celebrating our wedding!',url:url.href});else {await navigator.clipboard.writeText(url.href);setShared('Invitation link copied.');} }catch(e){if(e.name!=='AbortError')setShared('Copy this page URL to share the invitation.');}
  }
  return <>
    <RomanticFeedback/>
    <audio ref={audio} src={base+data.music} loop preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>{setPlaying(false);if(opened)setAudioError('The music file is unavailable.')}}/>
    {!opened ? <Opening onOpen={openInvite}/> : <div className={'site-content '+(display.bookMode?'storybook':'')}>
      <header className="nav"><a className="wordmark" href="#home">A <Icon name="heart" size={12}/> B</a><nav aria-label="Invitation sections"><a href="#events">Events</a><a href="#countdown">Countdown</a>{!display.hidePhotos&&<a href="#memories">Memories</a>}<a href="#love">Love</a></nav><button className="nav-share" onClick={share} aria-label="Share invitation"><Icon name="share" size={19}/></button></header>
      <main id="home" ref={start} tabIndex="-1">
        <section id="names" data-page-title="Aneena & Bibin" className={'hero book-page '+(!hero?'hero-centered':'')}><div className="hero-content page-paper"><p className="eyebrow">Together with our families</p><h1><Name value={data.bride}/><i>&</i><Name value={data.groom}/></h1><Ornament/><p className="hero-invite">We invite you to witness the beginning of our forever.</p><div className="story-dates">{data.events.map(e=><div key={e.id}><strong>{e.dayNumber}</strong><span>{e.month} {e.year}</span><small>{e.id==='betrothal'?'Betrothal':'Marriage'}</small></div>)}</div><a className="rose-button" href="#scripture">Begin our story <Icon name="down" size={17}/></a></div>{hero&&<div className="hero-photo"><img src={hero} alt="Wedding photograph"/><div className="hero-photo-frame"/><span className="photo-caption">{heroIsSample?'Illustrative wedding photo':'Love, faith & forever'}</span></div>}</section>
        <section id="scripture" data-page-title="Matthew 19:6" className="scripture book-page reveal"><div className="page-paper scripture-paper"><div className="scripture-cross" aria-hidden="true">✝</div><Ornament/><blockquote>“{data.verse}”</blockquote><cite>{data.verseRef}</cite></div></section>
        <section id="family" data-page-title="Our families" className="family section-pad book-page reveal"><div className="page-paper"><div className="section-heading"><p className="eyebrow">With our families' blessings</p><h2>Two families, one promise</h2><Ornament/></div><div className="family-grid"><div><h3><Name value={data.bride}/></h3><p className="family-role">Daughter of</p><strong>{data.brideParents}</strong><p>{data.brideAddress}</p></div><span className="family-heart"><Icon name="heart" size={24}/></span><div><h3><Name value={data.groom}/></h3><p className="family-role">Son of</p><strong>{data.groomParents}</strong><p>{data.groomAddress}</p></div></div><p className="family-invitation">We cordially invite your presence and prayers, together with your family, to grace these joyful occasions.</p></div></section>
        <section id="events" data-page-title="Our special days" className="events section-pad book-page reveal"><div className="page-paper"><div className="section-heading"><p className="eyebrow">Save the dates</p><h2>Our special days</h2><Ornament/></div><div className="events-grid">{data.events.map(event=><EventCard key={event.id} event={event}/>)}</div></div></section>
        <Countdown/>
        {!display.hidePhotos&&<section id="memories" data-page-title="Our memories" className="memories section-pad book-page reveal"><div className="page-paper"><div className="section-heading"><p className="eyebrow">Moments to cherish</p><h2>Our memories</h2><Ornament/><p>Little moments that become a lifetime of memories.</p></div><div className="galleries">{galleries.map(g=><Gallery key={g.id} gallery={g} interval={data.galleryInterval} onOpen={(gallery,index)=>setSelection({gallery,index})}/>)}</div></div></section>}
        <Love Ornament={Ornament}/>
        <section id="contact" data-page-title="With gratitude" className="closing section-pad book-page reveal"><div className="page-paper"><div className="section-heading"><p className="eyebrow">We can't wait to celebrate with you</p><h2 className="closing-names"><Name value={data.bride}/> &amp; <Name value={data.groom}/></h2><Ornament/></div><p>Sharing the happiness: {data.sharing}</p><div className="contact-links">{[...new Set(data.phones)].map(phone=><a key={phone} className="outline-button" href={'tel:'+phone}><Icon name="phone" size={17}/>{phone.replace(/^\+91/,'')}</a>)}<a className="outline-button" href={'mailto:'+data.email}><Icon name="mail" size={17}/>{data.email}</a></div><div className="closing-actions"><button className="rose-button" onClick={()=>{setChatMode('wish');setChatOpen(true)}}><Icon name="chat" size={17}/>Send a wedding wish</button>{!display.hidePhotos&&display.showOriginalCard&&<button className="outline-button" onClick={()=>setSelection({gallery:{title:'Original invitation',photos:[{url:original,alt:'Original wedding invitation card'}]},index:0})}>View original card</button>}<button className="outline-button" onClick={share}><Icon name="share" size={17}/>Share invitation</button></div><p role="status" className="helper">{shared}</p></div></section>
      </main>
      <footer>Made with love for Aneena & Bibin · January 2027</footer>
      <BookChrome onChat={()=>{if(!chatOpen)setChatMode('chat');setChatOpen(v=>!v)}} chatOpen={chatOpen} playing={playing} onMusic={toggleMusic}/>{audioError&&<div className="audio-notice" role="status">{audioError}</div>}
      <WeddingChat open={chatOpen} initialTab={chatMode} onClose={()=>setChatOpen(false)}/>
      <Lightbox selection={selection} onClose={()=>setSelection(null)} onChange={navigatePhoto}/>
    </div>}
  </>;
}
