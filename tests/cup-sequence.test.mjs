import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stages,transitionPlan} from '../src/cup-sequence.mjs';

test('opening introduces an empty variable before a name or value',()=>{
  assert.equal(stages[0].drink,null);assert.equal(stages[0].name,false);assert.equal(stages[0].value,false);
  assert.equal(stages[1].drink,null);assert.equal(stages[1].name,true);
});
test('water is poured before the value label is revealed',()=>{
  assert.equal(stages[2].drink,'water');assert.equal(stages[2].value,false);
  assert.equal(stages[3].drink,'water');assert.equal(stages[3].value,true);
  assert.deepEqual(transitionPlan('water','water'),[]);
});
test('replacing a drink is one guided click that drains and refills',()=>{
  assert.equal(stages[3].next,'Pour orange juice');assert.equal(stages[4].drink,'orange');
  assert.equal(stages[4].next,'Pour Coca-Cola');assert.equal(stages[5].drink,'cola');
  assert.deepEqual(transitionPlan('water','orange').map(p=>p.kind),['drain','pour']);
  assert.ok(stages.every(s=>s.next!=='Empty the cup'));
});
test('review replacements drain before pouring so values are not mixed',()=>{
  assert.deepEqual(transitionPlan('cola','water').map(p=>p.kind),['drain','pour']);
  assert.deepEqual(transitionPlan(null,'water').map(p=>p.kind),['pour']);
  assert.deepEqual(transitionPlan('water',null).map(p=>p.kind),['drain']);
  assert.deepEqual(transitionPlan('cola','cola',{replay:true}).map(p=>p.kind),['drain','pour']);
});
test('review choices arrive only after the cup demonstration and unknown liquids are rejected',()=>{
  assert.equal(stages.filter(s=>s.review).length,1);assert.equal(stages[6].review,true);
  assert.throws(()=>transitionPlan('not-a-drink','cola'));
});
