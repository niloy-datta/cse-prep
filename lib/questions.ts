import raw from "../data/sedp.json";
import masterRaw from "../data/sedp-master.json";
export type Priority = 1 | 2 | 3;
export type Question = {id:number;subject:string;topic:string;priority:Priority;question:string;choices:string[];answer:number;explanation:string;explanationBn?:string;memory?:string};
export type Answers = Record<number,number>;
export const bank = raw as Question[];
export const masterBank = masterRaw as Question[];
export const tiers: Record<Priority,string> = {3:"P1 · Highest",2:"P2 · High",1:"P3 · Supporting"};
export const subjects = [...new Set(bank.map(q=>q.subject))];
export const ordered = [...bank].sort((a,b)=>b.priority-a.priority||a.id-b.id);
export function shuffle<T>(items:readonly T[]):T[] {const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function mockBank(items:Question[]=bank){return ([3,2,1] as const).flatMap((p,i)=>shuffle(items.filter(q=>q.priority===p)).slice(0,[12,6,2][i]));}
export function score(items:Question[],answers:Answers){return items.filter(q=>answers[q.id]===q.answer).length;}
export function restore(raw:string|null,items:Question[]=bank):Answers {try{const parsed:unknown=JSON.parse(raw||"{}");if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))return {};const data=parsed as Record<string,unknown>;const valid:Answers={};for(const q of items){const a=data[q.id];if(typeof a==="number"&&Number.isInteger(a)&&a>=0&&a<q.choices.length)valid[q.id]=a;}return valid;}catch{return {};}}
