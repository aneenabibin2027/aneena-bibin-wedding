import React from 'react';

// Shared, hand-drawn line icons. CSS applies a distinct gentle motion to each
// family, and respects the visitor's reduced-motion preference.
const heartPath = 'M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z';
const tinyHeart = 'M12 16.2l-3.5-3.4a2.2 2.2 0 0 1 3.5-2.6 2.2 2.2 0 0 1 3.5 2.6L12 16.2Z';
const icons = {
  heart: <path d={heartPath}/>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  'pin-heart': <><path d="M20.5 10c0 5.4-8.5 11.4-8.5 11.4S3.5 15.4 3.5 10a8.5 8.5 0 1 1 17 0Z"/><path className="icon-accent" d="M12 14.2 8.2 10.5C5.7 7.9 9.6 5.8 12 8.3c2.4-2.5 6.3-.4 3.8 2.2Z"/></>,
  'calendar-plus': <><rect x="2.5" y="5" width="17" height="16" rx="2.4"/><path d="M6.5 3v4M15.5 3v4M2.5 9h17M7 13h2m-2 4h2m4-4h2"/><circle cx="18.5" cy="17.5" r="4.5" fill="var(--icon-surface,#fff7f4)"/><path className="icon-accent" d="M18.5 15v5M16 17.5h5"/></>,
  'map-heart': <><path d="M3 7.5 8.2 5l7.6 3 5.2-2.5v13l-5.2 2.3-7.6-3-5.2 2.3V7.5Z"/><path d="M8.2 5v12.8m7.6-5.2v8.2"/><g className="icon-accent"><path fill="var(--icon-surface,#fff7f4)" d="M15.7 3.6c-1.5-1.6-4-.1-3.4 1.9.5 1.6 3.4 4.3 3.4 4.3s2.9-2.7 3.4-4.3c.6-2-1.9-3.5-3.4-1.9Z"/></g><path strokeDasharray="1.1 2.1" d="M5 14c2.2-2 3-1.7 5.5-.5"/></>,
  'calendar-heart': <><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7 3v4M17 3v4M3 9h18"/><path className="icon-accent" d={tinyHeart}/></>,
  'calendar-bell': <><rect x="3" y="5" width="15" height="16" rx="2"/><path d="M7 3v4M14 3v4M3 9h15M7 13h3m-3 4h2"/><g className="icon-accent" fill="var(--icon-surface,#fff7f4)"><path d="M21 14a3 3 0 0 0-6 0c0 3-1.5 4-1.5 4h9s-1.5-1-1.5-4Z"/><path d="M17 20h2" fill="none"/></g></>,
  'engagement-ring': <><circle cx="12" cy="15.4" r="6.5"/><path d="M7.7 8.8 9 5h6l1.3 3.8L12 12.4 7.7 8.8Z"/><path className="icon-accent" d="M12 1v1.8M19.5 4.3l1.3-1.3M4.5 4.3 3.2 3"/><path d="m9 5 3 3.8L15 5M8 8.8h8"/></>,
  'wedding-rings': <><circle cx="8.8" cy="15" r="5.2"/><circle cx="15.2" cy="15" r="5.2"/><path className="icon-accent" d="M12 7.8 9.2 5.1C7.4 3.3 10 1.3 12 3.4c2-2.1 4.6-.1 2.8 1.7L12 7.8Z"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><g className="icon-clock-hand"><path d="M12 6.8V12l3.3 2"/></g><circle cx="12" cy="12" r=".7" fill="currentColor" stroke="none"/></>,
  bell: <><g className="icon-accent"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></g><path d="M3 6 1.7 8.2M21 6l1.3 2.2"/></>,
  music: <><path d="M9 18V5l12-2v13"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/></>,
  mute: <><path d="M3 9h4l5-4v14l-5-4H3V9ZM16 9l6 6m0-6-6 6"/></>,
  left:<path d="m15 18-6-6 6-6"/>,
  right:<path d="m9 18 6-6-6-6"/>,
  close:<path d="m6 6 12 12M18 6 6 18"/>,
  share:<><path d="m7.8 10.7 8.3-4.5m-8.3 7.1 8.3 4.5"/><circle cx="5" cy="12" r="2.7"/><circle cx="19" cy="5" r="2.7"/><circle cx="19" cy="19" r="2.7"/></>,
  phone:<><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-1.8 2c-3.1-1.4-5.8-4.1-7.2-7.2L9 8 7 3Z"/><g className="icon-accent"><path d="M15 3a6 6 0 0 1 6 6M15 7a2 2 0 0 1 2 2"/></g></>,
  mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/><path className="icon-accent" fill="var(--icon-surface,#fff7f4)" d="M12 16.2 9.5 14a1.6 1.6 0 0 1 2.5-1.8 1.6 1.6 0 0 1 2.5 1.8L12 16.2Z"/></>,
  down:<path d="m6 9 6 6 6-6"/>,
  up:<path d="m6 15 6-6 6 6"/>,
  send:<><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></>,
  chat:<><path d="M21 11.3a9 9 0 0 1-9 9 8.8 8.8 0 0 1-3.8-.8L3 21l1.7-5.2a9 9 0 1 1 16.3-4.5Z"/><path className="icon-accent" d="m12.5 15-3.4-3.4a2 2 0 0 1 3.4-2 2 2 0 0 1 3.4 2L12.5 15Z"/></>,
  church:<><path d="M3 21h18V11l-5-3V6l-4-3-4 3v2l-5 3v10ZM12 1v4M10 3h4M10 21v-6a2 2 0 0 1 4 0v6"/><circle className="icon-accent" cx="12" cy="9" r="1.3"/></>,
  reception:<><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="3.4"/><path d="M3 3v8m-1-8v5c0 1.7 2 1.7 2 0V3M3 11v10M21 3c-2 2-2 7 0 8v10"/></>,
  sparkle:<><path className="icon-accent" d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Z"/></>,
};
export function Icon({name,size=20,className='',...props}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" data-icon={name} className={`wedding-icon wedding-icon--${name} ${className}`.trim()} {...props}>{icons[name]}</svg>;
}
