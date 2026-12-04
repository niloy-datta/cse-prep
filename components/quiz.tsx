"use client";
import { useEffect, useMemo, useState } from "react";
import { bank, ordered, subjects, tiers, shuffle, mockBank, score, restore } from "../lib/questions";
import type { Question, Answers } from "../lib/questions";
const STORAGE="cse-prep-sedp-v1";
type Mode="practice"|"mock";
function QuestionCard({q,n,selected,reveal,locked,order,onSelect}:{q:Question;n:number;selected?:number;reveal:boolean;locked:boolean;order:number[];onSelect:(a:number)=>void}){
 const answered=selected!==undefined;
 return <article className="question"><div className="meta"><span className={"tier tier"+q.priority}>{tiers[q.priority]}</span><span>{q.subject} / {q.topic}</span><span className="qid">#{q.id}</span></div><h2>{n}. {q.question}</h2><div className="choices">{order.map((a,i)=>{
 const state=reveal&&(answered||locked)?a===q.answer?"correct":a===selected?"wrong":"":a===selected?"chosen":"";
 return <button type="button" key={a} disabled={locked} aria-pressed={a===selected} className={"option "+state} onClick={()=>onSelect(a)}><span className="letter">{String.fromCharCode(65+i)}</span><span>{q.choices[a]}</span>{state==="correct"&&<span className="result">✓</span>}{state==="wrong"&&<span className="result">×</span>}</button>;
 })}</div>{reveal&&(answered||locked)&&<div className="explanation" role="status"><strong>{!answered?"Unanswered":selected===q.answer?"Correct!":"Correct answer: "+q.choices[q.answer]}</strong><p>{q.explanation}</p></div>}</article>;
}
export default function Quiz(){
 const [progress,setProgress]=useState<Answers>({});const [ready,setReady]=useState(false);
 const [order,setOrder]=useState<Record<number,number[]>>({});
 const [mode,setMode]=useState<Mode>("practice");const [subject,setSubject]=useState("");const [priority,setPriority]=useState("");const [query,setQuery]=useState("");const [review,setReview]=useState(false);
 const [mock,setMock]=useState<Question[]>([]);const [answers,setAnswers]=useState<Answers>({});const [finished,setFinished]=useState(false);
 useEffect(()=>{try{setProgress(restore(localStorage.getItem(STORAGE)));}catch{}setOrder(Object.fromEntries(bank.map(q=>[q.id,shuffle([0,1,2,3])])));setReady(true);},[]);
 useEffect(()=>{if(ready){try{localStorage.setItem(STORAGE,JSON.stringify(progress));}catch{}}},[progress,ready]);
 const filtered=useMemo(()=>ordered.filter(q=>(!subject||q.subject===subject)&&(!priority||q.priority===Number(priority))&&(!query.trim()||(q.question+" "+q.topic+" "+q.subject).toLowerCase().includes(query.trim().toLowerCase()))&&(!review||(progress[q.id]!==undefined&&progress[q.id]!==q.answer))),[subject,priority,query,review,progress]);
 const attempted=Object.keys(progress).length;const correct=score(bank,progress);const wrong=attempted-correct;const accuracy=attempted?Math.round(correct/attempted*100):0;
 function startMock(){setMock(mockBank());setAnswers({});setFinished(false);setMode("mock");window.scrollTo({top:0,behavior:"smooth"});}
 function submit(){if(finished)return;setFinished(true);setProgress(prev=>({...prev,...answers}));window.scrollTo({top:0,behavior:"smooth"});}
 function reset(){if(window.confirm("Reset saved practice progress?")){setProgress({});setReview(false);}}
 const list=mode==="practice"?filtered:mock;const active=mode==="practice"?progress:answers;
 return <><header className="topbar"><div className="brand"><span className="logo">C</span><span>CSE<span className="accent">Prep</span></span></div><span className="course">CSE 417 / SEDP</span></header><main>
 <section className="hero"><div className="eyebrow">ACADEMIC EXAM PREPARATION</div><h1>Study smarter.<br/><span className="accent">Practice what matters.</span></h1><p>Software Engineering &amp; Design Pattern — priority-ranked MCQs, clear explanations and exam-style mock tests.</p><div className="hero-actions"><button className="primary" onClick={()=>{setMode("practice");setSubject("");setPriority("3");setReview(false);setQuery("");}}>Start highest priority →</button><button onClick={startMock}>Take mock test</button></div></section>
 <section className="stats" aria-label="Progress statistics">{[[bank.length,"Questions"],[bank.filter(q=>q.priority===3).length,"Highest priority"],[attempted,"Practiced"],[accuracy+"%","Accuracy"]].map(([n,label])=><div className="stat" key={label}><strong>{n}</strong><span>{label}</span></div>)}</section>
 <section className="progress-panel"><div><strong>Study progress</strong><span>{attempted} / {bank.length} completed · {correct} correct · {wrong} incorrect</span></div><progress value={attempted} max={bank.length} aria-label="Study progress"/><button className="small" onClick={reset}>Reset</button></section>
 <div className="workspace"><nav aria-label="Practice modes" className="tabs"><button aria-pressed={mode==="practice"} onClick={()=>setMode("practice")}>Practice bank</button><button aria-pressed={mode==="mock"} onClick={()=>{if(!mock.length)startMock();else setMode("mock");}}>Mock exam</button></nav>
 {mode==="practice"?<><div className="filters"><input aria-label="Search questions" placeholder="Search questions or topics" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Subject" value={subject} onChange={e=>setSubject(e.target.value)}><option value="">All subjects</option>{subjects.map(s=><option key={s}>{s}</option>)}</select><select aria-label="Priority" value={priority} onChange={e=>setPriority(e.target.value)}><option value="">All priorities</option>{([3,2,1] as const).map(p=><option key={p} value={p}>{tiers[p]}</option>)}</select><button aria-pressed={review} onClick={()=>setReview(v=>!v)}>{review?"Show all":"Review mistakes"}</button></div><p className="summary">{list.length} questions · Highest study priority first</p></>:<div className="mock-panel"><strong>{finished?"Mock result: "+score(mock,answers)+" / "+mock.length:"Mock exam · "+Object.keys(answers).length+" / "+mock.length+" answered"}</strong><p>{finished?"Review explanations below. Attempted answers are saved to your study progress.":"20 questions · 12 highest, 6 high, 2 supporting. Answers are revealed after submission."}</p>{finished&&<button className="primary" onClick={startMock}>New mock test</button>}</div>}
 {!list.length&&<div className="question"><h2>No matching questions</h2><p>Change filters or start another practice session.</p></div>}
 {list.map((q,i)=><QuestionCard key={mode+"-"+q.id} q={q} n={i+1} selected={active[q.id]} reveal={mode==="practice"||finished} locked={mode==="mock"&&finished} order={order[q.id]||[0,1,2,3]} onSelect={a=>mode==="practice"?setProgress(v=>({...v,[q.id]:a})):setAnswers(v=>({...v,[q.id]:a}))}/>)}
 {mode==="mock"&&!finished&&<button className="primary submit" onClick={submit}>Submit mock exam</button>}</div>
 <footer>Priority is syllabus-based, not a measured exam probability. Progress is stored locally in this browser.</footer></main></>;
}
