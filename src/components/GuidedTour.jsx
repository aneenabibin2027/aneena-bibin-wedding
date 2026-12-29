import React, {useEffect,useState} from 'react';
import { Icon } from './Icon.jsx';

export const tourSteps = [
  {id:'names',title:'The beginning',text:'Read our blessing and watch the live countdown. It will always stay with you as you turn the pages.'},
  {id:'family',title:'Meet our families',text:'The families who invite you to share this special moment.'},
  {id:'events',title:'Save our special day',text:'The betrothal date, time, church and reception are here. Tap Maps for directions or add a calendar reminder.'},
  {id:'memories',title:'Our memories',text:'Swipe through the photographs or tap one to view it.'},
  {id:'love',title:'Send a little love',text:'Watch the hearts grow with every second. Tap the heart to add your own reaction.'},
  {id:'contact',title:'Ask & wish',text:'Send a blessing, ask for marriage details or share the invitation with your loved ones.'},
];
const storageKey='aneena-bibin-tour-v3';
export function tourWasSeen(){try{return sessionStorage.getItem(storageKey)==='yes'}catch{return false}}
export function rememberTour(){try{sessionStorage.setItem(storageKey,'yes')}catch{}}
export default function GuidedTour({hidePhotos,active,onClose,onChat}) {
  const steps=tourSteps.filter(step=>step.id!=='memories'||!hidePhotos);
  const [index,setIndex]=useState(0);
  const step=steps[index];
  useEffect(()=>{if(active)setIndex(0)},[active]);
  useEffect(()=>{
    if(!active)return;
    const el=document.getElementById(step.id);
    el?.classList.add('tour-highlight');
    return()=>el?.classList.remove('tour-highlight');
  },[active,step.id]);
  if(!active)return null;
  function move(next) {
    if(next>=steps.length){onClose();return}
    setIndex(next);
    document.getElementById(steps[next].id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  }
  return <aside className="journey-tour" role="region" aria-label="Invitation guided tour">
    <div className="tour-top"><span><Icon name="sparkle" size={17}/> Your invitation tour · {index+1}/{steps.length}</span><button aria-label="Skip invitation tour" onClick={onClose}><Icon name="close" size={18}/></button></div>
    <h3>{step.title}</h3><p>{step.text}</p>
    <div className="tour-actions"><button className="tour-skip" onClick={onClose}>Skip tour</button>{index>0&&<button className="outline-button" onClick={()=>move(index-1)} aria-label="Previous tour step"><Icon name="left" size={17}/></button>}{index===steps.length-1?<button className="rose-button" onClick={()=>{onClose();onChat()}}>Ask & wish <Icon name="chat" size={18}/></button>:<button className="rose-button" onClick={()=>move(index+1)}>Next page <Icon name="right" size={18}/></button>}</div>
  </aside>;
}
