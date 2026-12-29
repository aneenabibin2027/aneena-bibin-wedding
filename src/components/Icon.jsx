import React from 'react';
const icons = {
  heart: <path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z"/>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  music: <><path d="M9 18V5l12-2v13"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/></>,
  mute: <><path d="m4 9 5 0 5-4v14l-5-4H4ZM18 9l5 6m0-6-5 6"/></>,
  left:<path d="m15 18-6-6 6-6"/>, right:<path d="m9 18 6-6-6-6"/>,
  close:<path d="m6 6 12 12M18 6 6 18"/>,
  share:<><path d="M8 12l8-5M8 12l8 5"/><circle cx="5" cy="12" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="19" cy="19" r="3"/></>,
  phone:<path d="M6 3H3c-1 10 8 19 18 18v-3l-5-3-2 2c-3-1-6-4-7-7l2-2-3-5Z"/>,
  mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></>,
  down:<path d="m6 9 6 6 6-6"/>,
  church:<><path d="M3 21h18V11l-9-7-9 7ZM12 1v5M9 3h6M10 21v-7h4v7"/></>,
};
export function Icon({name,size=20,...props}) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{icons[name]}</svg>; }
