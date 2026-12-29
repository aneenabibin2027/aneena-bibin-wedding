import React, { useEffect, useRef, useState } from 'react';
import { weddingAnswer, faqTopics, wishLinks } from '../assistant.js';
import { wedding } from '../wedding.config.js';
import { Icon } from './Icon.jsx';

const greeting = { role:'bot', text:'Hello! I’m the wedding invitation assistant. Ask me about Aneena & Bibin’s celebration, or send the couple a wish.' };
const templates = [
  'May your life together be filled with grace, joy and endless love. Congratulations!',
  'Wishing you both a beautiful beginning and a lifetime of happiness together.',
  'May God bless your marriage with faith, peace and wonderful memories.',
];
export default function WeddingChat({open, initialTab, onClose}) {
  const [tab,setTab] = useState('chat');
  const [messages,setMessages] = useState([greeting]);
  const [question,setQuestion] = useState('');
  const [name,setName] = useState('');
  const [wish,setWish] = useState('');
  const [preview,setPreview] = useState(false);
  const history=useRef(null), panel=useRef(null), close=useRef(null);
  useEffect(()=>{if(open){setTab(initialTab||'chat');setPreview(false);close.current?.focus();}},[open,initialTab]);
  useEffect(()=>{if(open&&tab==='chat')history.current?.scrollTo({top:history.current.scrollHeight,behavior:'smooth'});},[messages,open,tab]);
  useEffect(()=>{if(!open)return;const handle=e=>{if(e.key==='Escape')onClose();};window.addEventListener('keydown',handle);return()=>window.removeEventListener('keydown',handle);},[open,onClose]);
  function ask(text) {
    const q=text.trim().slice(0,280);if(!q)return;
    setMessages(prev=>[...prev,{role:'user',text:q},{role:'bot',text:weddingAnswer(q)}].slice(-40));setQuestion('');
  }
  const marriage=wedding.events.find(event=>event.id==='wedding');
  const ready=name.trim()&&wish.trim();
  const links=ready?wishLinks({name,message:wish}):null;
  if(!open)return null;
  return <aside ref={panel} className="wedding-chat" role="dialog" aria-label="Wedding invitation assistant">
    <div className="chat-header"><div className="chat-avatar"><Icon name="heart" size={21}/></div><div><h2>Wedding assistant</h2><p>Aneena & Bibin</p></div><button ref={close} className="chat-close" onClick={onClose} aria-label="Close wedding assistant"><Icon name="close"/></button></div>
    <div className="chat-tabs" role="tablist" aria-label="Choose assistant mode"><button role="tab" aria-selected={tab==='chat'} onClick={()=>setTab('chat')}>Ask a question</button><button role="tab" aria-selected={tab==='wish'} onClick={()=>setTab('wish')}>Send a wish</button></div>
    {tab==='chat' ? <>
      <div className="chat-history" ref={history} aria-live="polite" aria-label="Conversation">{messages.map((m,i)=><div key={i} className={'chat-bubble '+m.role}>{m.text}</div>)}</div>
      <div className="chat-marriage-note"><Icon name="wedding-rings" size={23}/><div><strong>Marriage ceremony</strong><span>{marriage.day}, {marriage.dayNumber} {marriage.month} {marriage.year} · {marriage.time} IST</span><span>{marriage.venue}, {marriage.area}</span></div></div>
      <div className="chat-quick" aria-label="Suggested questions">{faqTopics.map(([label,q])=><button key={label} onClick={()=>ask(q)}>{label}</button>)}</div>
      <form className="chat-form" onSubmit={e=>{e.preventDefault();ask(question)}}><input aria-label="Ask about the wedding invitation" placeholder="Ask about the invitation…" value={question} onChange={e=>setQuestion(e.target.value)} maxLength={280}/><button disabled={!question.trim()} aria-label="Send question" className="send-question"><Icon name="send" size={19}/></button></form><p className="chat-footnote">Answers are limited to the invitation details.</p>
    </> : <div className="wish-pane">
      <p className="wish-intro">Send a personal blessing to the happy couple.</p><p className="wish-marriage-line">{marriage.day}, {marriage.dayNumber} {marriage.month} {marriage.year} · {marriage.time} IST</p>
      <form onSubmit={e=>{e.preventDefault();if(ready)setPreview(true)}}>
        <label htmlFor="wish-name">Your name</label><input id="wish-name" value={name} maxLength={80} required placeholder="Your name" onChange={e=>{setName(e.target.value);setPreview(false)}}/>
        <label htmlFor="wish-message">Your message</label><textarea id="wish-message" required rows={4} maxLength={600} placeholder="Write your wedding wishes…" value={wish} onChange={e=>{setWish(e.target.value);setPreview(false)}}/>
        <div className="wish-templates">{templates.map((t,i)=><button type="button" key={t} onClick={()=>{setWish(t);setPreview(false)}}>Wish {i+1}</button>)}</div>
        <button className="rose-button wish-preview" disabled={!ready} type="submit">Preview wish</button>
      </form>
      {preview&&links&&<div className="wish-email"><p><strong>To:</strong> {wedding.email}</p><p><strong>Subject:</strong> {links.subject}</p><div className="wish-body">{links.body}</div><a className="rose-button" href={links.gmail} target="_blank" rel="noopener noreferrer"><Icon name="mail" size={17}/>Open in Gmail</a><a className="outline-button" href={links.mailto}>Use another email app</a><p className="helper">Your email opens as a draft. Sign in to your own account and press Send there.</p></div>}
    </div>}
  </aside>;
}
