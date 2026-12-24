import test from 'node:test'; import assert from 'node:assert';
import {points,nextBall,overs} from './logic.js';
test('points',()=>{assert.equal(points('0-5',4),10);assert.equal(points('6-10',4),3);assert.equal(points('11+',4),0)});
test('wide is not a legal ball',()=>{const b=nextBall(null,()=>0.99);assert.equal(b.legal,0);assert.equal(b.runs,1)});
test('overs',()=>assert.equal(overs(13),'2.1'));
