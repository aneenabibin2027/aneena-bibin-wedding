import { test } from 'node:test';
import assert from 'node:assert/strict';
import { eventPhase, elapsed, countdown, mapsLink, calendarText } from '../src/time.js';
import { wedding } from '../src/wedding.config.js';
const events=wedding.events;
test('countdown uses exact IST betrothal timestamp',()=>{
  const p=eventPhase(new Date('2027-01-09T10:59:59+05:30'),events);
  assert.equal(p.event.id,'betrothal');assert.equal(p.values.Seconds,1);
});
test('switches to wedding at betrothal start',()=>{
  const p=eventPhase(new Date(events[0].date),events);
  assert.equal(p.event.id,'wedding');assert.deepEqual(p.values,{Days:8,Hours:1,Minutes:5,Seconds:0});
});
test('switches to unlimited married-life timer at wedding start',()=>{
  const p=eventPhase(new Date(events[1].date),events);
  assert.equal(p.married,true);assert.deepEqual(p.values,{Years:0,Months:0,Days:0,Hours:0,Minutes:0,Seconds:0});
});
test('calendar-correct married-life years and months',()=>{
  assert.deepEqual(elapsed(events[1].date,'2030-03-19T13:07:11+05:30'),{Years:3,Months:2,Days:2,Hours:1,Minutes:2,Seconds:11});
  assert.deepEqual(elapsed('2027-01-31T12:00:00+05:30','2027-02-28T12:00:00+05:30'),{Years:0,Months:1,Days:0,Hours:0,Minutes:0,Seconds:0});
});
test('long-term countdown continues decades',()=>{
  assert.equal(eventPhase(new Date('2097-01-17T12:05:00+05:30'),events).values.Years,70);
});
test('no negative countdown',()=>assert.equal(countdown(-1000).Seconds,0));
test('calendar exports UTC date and 60 minute alarm',()=>{
  const ics=calendarText(events[0],'Aneena & Bibin',0);
  assert.match(ics,/DTSTART:20270109T053000Z/);assert.match(ics,/TRIGGER:-PT1H/);
  assert.match(calendarText(events[1],'Aneena & Bibin',0),/DTSTART:20270117T063500Z/);
});
test('Google Maps search encodes query, exact URL override supported',()=>{
  assert.equal(mapsLink('A & B'),'https://www.google.com/maps/search/?api=1&query=A%20%26%20B');
  assert.equal(mapsLink('A','https://maps.google.com/?q=A'),'https://maps.google.com/?q=A');
});
