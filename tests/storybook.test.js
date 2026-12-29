import { test } from 'node:test';
import assert from 'node:assert/strict';
import { display } from '../src/display.config.js';
import { wedding } from '../src/wedding.config.js';
import { elapsedLove,totalLove } from '../src/loveCount.js';
import { weddingAnswer,restrictedReply,wishLinks } from '../src/assistant.js';
import worker from '../shared-reactions/worker.js';

test('photo galleries hidden by default; illustration independent',()=>assert.equal(display.hidePhotos,true));
test('contact info deduplicated and names capitalized',()=>{
  assert.equal(wedding.bride,'Aneena');
  assert.deepEqual(wedding.phones,['+919961927935','+919562301235']);
  assert.equal(wedding.email,'aneenabibin2027@gmail.com');
});
test('love increases once per second, persists mathematically since launch, adds taps',()=>{
  const start='2026-12-29T21:07:00+05:30', t=Date.parse(start);
  assert.equal(elapsedLove(start,t-1000),0);
  assert.equal(totalLove(start,t+90000,7),97);
  assert.equal(totalLove(start,t+91000,7),98);
  assert.equal(totalLove(start,t+91000,8),99);
});
test('assistant answers only configured invitation facts',()=>{
  assert.match(weddingAnswer('When is the betrothal?'),/09 January 2027 at 11:00 AM/);
  assert.match(weddingAnswer('When is the wedding?'),/17 January 2027 at 12:05 PM/);
  assert.match(weddingAnswer('Where is reception?'),/St. Joseph’s Church Parish Hall/);
  assert.match(weddingAnswer('Who are their parents?'),/Shency Pavu/);
  assert.match(weddingAnswer('What is the Bible verse?'),/Matthew 19:6/);
  assert.match(weddingAnswer('Phone number?'),/9961927935/);
  assert.equal(weddingAnswer('Who won the cricket match?'),restrictedReply);
  assert.equal(weddingAnswer('Write some Python code'),restrictedReply);
  assert.equal(weddingAnswer('What is the weather on the wedding date?'),restrictedReply);
});
test('Gmail wish composer encodes recipient, subject and wish without sending',()=>{
  const result=wishLinks({name:'Alice & Bob',message:'May God bless you both!'});
  const url=new URL(result.gmail);
  assert.equal(url.hostname,'mail.google.com');
  assert.equal(url.searchParams.get('to'),wedding.email);
  assert.match(url.searchParams.get('body'),/Alice & Bob/);
  assert.match(url.searchParams.get('body'),/May God bless you both!/);
  assert.match(result.mailto,/^mailto:aneenabibin2027@gmail.com\?/);
});
test('shared backend persists and deduplicates taps across different clients',async()=>{
  const ids=new Set();
  const db={prepare(sql){return {bind(id){return {id}},async first(){return {total:ids.size}}}},async batch(statements){for(const s of statements)ids.add(s.id)}};
  const env={DB:db,ALLOWED_ORIGINS:'https://example.github.io'};
  const make=ids=>new Request('https://worker.example/reactions',{method:'POST',headers:{Origin:'https://example.github.io','Content-Type':'application/json'},body:JSON.stringify({ids})});
  assert.equal((await (await worker.fetch(make(['first-visitor-tap-1']),env)).json()).total,1);
  assert.equal((await (await worker.fetch(make(['second-visitor-tap-1','first-visitor-tap-1']),env)).json()).total,2);
  assert.equal((await (await worker.fetch(new Request('https://worker.example/reactions'),env)).json()).total,2);
  assert.equal((await worker.fetch(make(['bad']),env)).status,400);
  const blocked=new Request('https://worker.example/reactions',{headers:{Origin:'https://bad.example'}});
  assert.equal((await worker.fetch(blocked,env)).status,403);
});
