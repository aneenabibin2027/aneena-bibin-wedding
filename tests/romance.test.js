import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { wedding } from '../src/wedding.config.js';

test('ceremony date artwork preserves both invitation dates and distinct motifs', async () => {
  const server = await createServer({ logLevel:'silent', server:{middlewareMode:true,hmr:false,watch:null}, appType:'custom' });
  try {
    const { default: EventDate } = await server.ssrLoadModule('/src/components/EventDate.jsx');
    const betrothal=renderToStaticMarkup(createElement(EventDate,{event:wedding.events[0]}));
    const marriage=renderToStaticMarkup(createElement(EventDate,{event:wedding.events[1]}));
    assert.match(betrothal,/promise-date/);
    assert.match(betrothal,/data-icon="engagement-ring"/);
    assert.match(betrothal,/>09</);
    assert.match(betrothal,/Saturday/);
    assert.match(marriage,/chapel-date/);
    assert.match(marriage,/data-icon="wedding-rings"/);
    assert.match(marriage,/>17</);
    assert.match(marriage,/Sunday/);
    assert.match(betrothal,/January 2027/);
    assert.match(marriage,/January 2027/);
    const { Icon }=await server.ssrLoadModule('/src/components/Icon.jsx');
    for(const name of ['pin-heart','calendar-plus','map-heart','calendar-heart','calendar-bell','church','reception','heart','phone','mail','chat','up','down','music','send','sparkle']){
      const rendered=renderToStaticMarkup(createElement(Icon,{name}));
      assert.match(rendered,new RegExp('data-icon="'+name+'"'));
      assert.match(rendered,/<(?:path|circle|rect|g|ellipse)\b/);
      assert.match(rendered,/aria-hidden="true"/);
    }
  } finally { await server.close(); }
});
