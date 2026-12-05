import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read = name => JSON.parse(readFileSync(new URL("../data/"+name, import.meta.url),"utf8"));
const master = read("sedp-master.json");
const original = read("sedp.json");
test("master contains 100 unique valid questions, independent of original ids",()=>{
  assert.equal(master.length,100);
  assert.equal(new Set([...original,...master].map(q=>q.id)).size,original.length+master.length);
  assert.equal(new Set(master.map(q=>q.question)).size,100);
  for(const q of master){
    assert.equal(q.choices.length,4);
    assert.equal(new Set(q.choices).size,4);
    assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);
    assert.ok([1,2,3].includes(q.priority));
    for(const key of ["subject","topic","question","explanation","explanationBn","memory"]) assert.ok(q[key]?.trim(),key);
    assert.match(q.explanationBn,/[\u0980-\u09ff]/);
  }
});
test("master has expected subject coverage and enough questions for the weighted mock",()=>{
  const counts=Object.fromEntries([...new Set(master.map(q=>q.subject))].map(s=>[s,master.filter(q=>q.subject===s).length]));
  assert.deepEqual(counts,{"SOLID & OOP":20,"Design Patterns":30,"UML":30,"SDLC":8,"Agile & Scrum":6,"SRS & Testing":6});
  for(const [p,n] of [[3,12],[2,6],[1,2]]) assert.ok(master.filter(q=>q.priority===p).length>=n);
});
