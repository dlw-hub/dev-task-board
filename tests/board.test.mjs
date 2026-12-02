import test from 'node:test';
import assert from 'node:assert/strict';
import {createTask, moveTask, deleteTask} from '../board.mjs';
test('create trims title without mutating input',()=>{const initial=[];assert.deepEqual(createTask(initial,'  Build API  ','1'),[{id:'1',title:'Build API',status:'todo'}]);assert.deepEqual(initial,[]);});
test('reject invalid titles',()=>{for(const title of ['', '  ', null, 'x'.repeat(121)]) assert.throws(()=>createTask([],title,'1'));});
test('move only selected task',()=>{const a=createTask(createTask([],'A','1'),'B','2');const b=moveTask(a,'1','done');assert.equal(b[0].status,'done');assert.equal(b[1].status,'todo');assert.equal(a[0].status,'todo');});
test('invalid status',()=>assert.throws(()=>moveTask([],'1','unknown')));
test('delete task',()=>{const a=createTask([],'A','1');assert.deepEqual(deleteTask(a,'1'),[]);assert.equal(a.length,1);});
