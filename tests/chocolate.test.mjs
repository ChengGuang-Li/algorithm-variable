import {test} from 'node:test';
import assert from 'node:assert/strict';
import {products,checkout,money} from '../src/chocolate.mjs';
import {stages} from '../src/cup-sequence.mjs';
test('each chocolate stores only a string name and integer whole-dollar price',()=>{
 for(const product of products){
  const result=checkout(product.id);
  assert.deepEqual(Object.keys(result),['productName','price']);
  assert.equal(result.productName,product.name);assert.equal(result.price,product.price);
  assert.equal(typeof result.productName,'string');assert.ok(Number.isInteger(result.price));
 }
 assert.equal(money(15),'$15');assert.throws(()=>checkout(null));
});
test('String and Integer are introduced before the checkout application',()=>{
 const types=stages.filter(s=>s.types!==undefined),shop=stages.filter(s=>s.shop!==undefined);
 assert.deepEqual(types.map(s=>s.types),[0,1,2]);
 assert.ok(stages.indexOf(types.at(-1))<stages.indexOf(shop[0]));
 assert.deepEqual(shop.map(s=>s.shop),[0,1,2,3,4]);
 assert.equal(shop[3].next,'Print the receipt');
 assert.ok(stages.every(s=>!/quantity|total|multiply/i.test(s.title+' '+s.caption+' '+s.next)));
});
