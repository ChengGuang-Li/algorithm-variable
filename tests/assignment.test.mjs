import {test} from 'node:test';
import assert from 'node:assert/strict';
import {assignmentModel,lastReveal} from '../src/assignment.mjs';
import {products} from '../src/chocolate.mjs';
import {stages} from '../src/cup-sequence.mjs';
test('two assignment pages follow the receipt and use the selected chocolate',()=>{
 const pages=stages.filter(s=>s.assignment);
 assert.deepEqual(pages.map(s=>s.assignment),['name','price']);
 assert.ok(stages.indexOf(pages[0])>stages.findIndex(s=>s.shop===4));
 for(const p of products){
  const n=assignmentModel(p,'name',6),i=assignmentModel(p,'price',6);
  assert.equal(n.stored,p.name);assert.equal(i.stored,p.price);
 }
});
test('expressions are evaluated before assigning their result',()=>{
 for(const p of products)for(const kind of ['name','price']){
  const waiting=assignmentModel(p,kind,7),evaluated=assignmentModel(p,kind,8),stored=assignmentModel(p,kind,lastReveal);
  assert.equal(waiting.stored,undefined);assert.equal(evaluated.stored,undefined);
  assert.equal(stored.stored,stored.expressionResult);
  const result=Function('return ('+stored.expression+')')();
  assert.equal(result,stored.stored);
  assert.equal(typeof result,kind==='name'?'string':'number');
 }
});
