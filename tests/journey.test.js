import { test } from 'node:test';
import assert from 'node:assert/strict';
import { display } from '../src/display.config.js';
import { wedding } from '../src/wedding.config.js';
import { cinematicPhase, visibleEvents } from '../src/time.js';
const events=wedding.events;
test('marriage details are disabled by default, but can be restored',()=>{
  assert.equal(display.showMarriageDetails,false);
  assert.deepEqual(visibleEvents(events,false).map(e=>e.id),['betrothal']);
  assert.deepEqual(visibleEvents(events,true).map(e=>e.id),['betrothal','wedding']);
  assert.equal(display.showPencilArt,true);
  assert.equal(display.guidedTour,true);
});
test('cinematic countdown progresses from betrothal to marriage independently of visibility',()=>{
  const before=cinematicPhase(Date.parse('2027-01-09T10:59:59+05:30'),events);
  assert.equal(before.title,'Until our betrothal');
  assert.deepEqual(before.values,{Months:0,Days:0,Hours:0,Minutes:0,Seconds:1});
  const next=cinematicPhase(Date.parse(events[0].date),events);
  assert.equal(next.title,'Until our wedding');
  assert.deepEqual(next.values,{Months:0,Days:8,Hours:1,Minutes:5,Seconds:0});
});
test('golden forever phase starts exactly at marriage and continues by calendar years and months',()=>{
  const at=cinematicPhase(Date.parse(events[1].date),events);
  assert.equal(at.married,true);
  assert.deepEqual(at.values,{Years:0,Months:0,Days:0,Hours:0,Minutes:0,Seconds:0});
  const after=cinematicPhase(Date.parse('2030-03-19T13:07:11+05:30'),events);
  assert.equal(after.title,'Our forever has begun');
  assert.deepEqual(after.values,{Years:3,Months:2,Days:2,Hours:1,Minutes:2,Seconds:11});
});
