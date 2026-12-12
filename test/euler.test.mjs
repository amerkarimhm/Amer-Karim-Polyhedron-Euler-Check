import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';import E from '../lib.js';
test('four standard convex solids pass',()=>{for(const k of ['cube','tetra','octa','prism']){const r=E.check(E.preset(k));assert.equal(r.chi,2);assert.equal(r.pass,true);}});
test('wrong characteristic fails',()=>{const r=E.check([8,12,7]);assert.equal(r.chi,3);assert.equal(r.tests.euler,false);});
test('minimum sizes and incidences are independent of Euler',()=>{const r=E.check([2,2,2]);assert.equal(r.tests.euler,true);assert.equal(r.tests.minimum,false);assert.equal(r.tests.incidence,false);assert.equal(r.pass,false);});
test('edge limit catches a count exceeding all pairs',()=>assert.equal(E.check([4,7,5]).tests.simple,false));
test('bad input gives field name',()=>{assert.throws(()=>E.check(['',12,6]),/الرؤوس/);assert.throws(()=>E.check([8,'2.5',6]),/الأحرف/);assert.throws(()=>E.check([8,12,'1000000']),/الأوجه/);});
test('preset does not expose mutable defaults',()=>{E.preset('cube')[0]=0;assert.equal(E.preset('cube')[0],8);assert.equal(E.preset('bad'),null);});
test('browser global and page wiring',()=>{const c={};c.self=c;vm.runInNewContext(readFileSync(new URL('../lib.js',import.meta.url),'utf8'),c);assert.equal(c.Euler.check([8,12,6]).chi,2);const h=readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(h,/src="lib\.js\?v=1"/);assert.match(h,/Euler\.check/);const ids=[...h.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length);});
test('exactly three counts are required',()=>{assert.throws(()=>E.check([8,12]),/الرؤوس والأحرف والأوجه/);assert.throws(()=>E.check(null),/الرؤوس والأحرف والأوجه/);});
