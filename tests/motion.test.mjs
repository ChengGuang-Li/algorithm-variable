import {test} from 'node:test';
import assert from 'node:assert/strict';
import {motionStorageKey,readMotionPreference,saveMotionPreference,shouldReduceMotion} from '../src/motion.mjs';

test('animations default to On even when the operating system requests reduced motion',()=>{
  assert.equal(readMotionPreference({getItem:()=>null}),'full');
  assert.equal(shouldReduceMotion('full',true),false);
  assert.equal(shouldReduceMotion('full',false),false);
  assert.equal(shouldReduceMotion('reduced',false),true);
});

test('only an explicit Off preference disables animation and the teacher can turn it back on',()=>{
  const values=new Map(),storage={getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
  assert.equal(readMotionPreference(storage),'full');
  saveMotionPreference(storage,'full');
  assert.equal(readMotionPreference(storage),'full');
  saveMotionPreference(storage,'reduced');
  assert.equal(readMotionPreference(storage),'reduced');
  saveMotionPreference(storage,'full');
  assert.equal(readMotionPreference(storage),'full');
  values.set(motionStorageKey,'invalid');
  assert.equal(readMotionPreference(storage),'full');
});

test('managed browsers with blocked storage can still run the lesson',()=>{
  const blocked={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')},removeItem(){throw Error('blocked')}};
  assert.equal(readMotionPreference(blocked),'full');
  assert.doesNotThrow(()=>saveMotionPreference(blocked,'full'));
  assert.doesNotThrow(()=>saveMotionPreference(blocked,'reduced'));
});
