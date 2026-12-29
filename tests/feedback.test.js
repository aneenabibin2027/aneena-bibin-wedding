import {test} from 'node:test';
import assert from 'node:assert/strict';
import {feedbackTarget} from '../src/romanticFeedback.js';
import {display} from '../src/display.config.js';

// Minimal ancestor/selector simulation for the delegated classification logic.
const element=({action=null,control=false,disabled=false,backdrop=false}={})=>({
  closest(selector){
    if(selector==='button, a[href]')return action;
    if(selector==='[aria-disabled="true"],[inert]')return disabled?this:null;
    return control?this:null;
  },
  matches(selector){return selector==='.lightbox'&&backdrop;}
});
const action=(disabled=false)=>({matches:()=>disabled,closest:()=>null});
const click={detail:1,button:0};

test('background waves enabled by default; pointer click on non-interactive content creates ripple',()=>{
  assert.equal(display.tapHeartRipples,true);
  assert.equal(feedbackTarget(element(),click).kind,'background');
  assert.equal(feedbackTarget(element(),click,false).kind,'none');
});
test('existing action animation retained for nested button icon or link, including keyboard',()=>{
  const button=action();
  assert.deepEqual(feedbackTarget(element({action:button}),click),{kind:'action',element:button});
  assert.equal(feedbackTarget(element({action:button}),{detail:0,button:0},false).kind,'action');
});
test('disabled and love counter actions, form controls and closing backdrop do not receive background waves',()=>{
  assert.equal(feedbackTarget(element({action:action(true)}),click).kind,'none');
  assert.equal(feedbackTarget(element({control:true}),click).kind,'none');
  assert.equal(feedbackTarget(element({disabled:true}),click).kind,'none');
  assert.equal(feedbackTarget(element({backdrop:true}),click).kind,'none');
});
test('programmatic, keyboard-only and secondary-button background events do not trigger ripples',()=>{
  assert.equal(feedbackTarget(element(),{detail:0,button:0}).kind,'none');
  assert.equal(feedbackTarget(element(),{detail:1,button:2}).kind,'none');
  assert.equal(feedbackTarget(null,click).kind,'none');
});
