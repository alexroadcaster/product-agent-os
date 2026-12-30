/** Offline study design only. No provider calls, participant recruitment or answer storage. */
import {createHash} from 'node:crypto';
import {reviewTask,type ReviewInput,type ReviewMode} from '../../packages/contracts/issues/task-review.ts';

const modes:ReviewMode[]=['plain','full','adaptive',{omit:'logic'},{omit:'meaning'},{omit:'strategy'},{omit:'synthesis'}];
const rubric=['goal','user','constraint','alternative','risk','revisit'] as const;
type Ballot={judge:string;marks:readonly ('supported'|'wrong'|'missing')[]};
const digest=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');

/** Design inventory for the organizer. A participant receives one arm and later the transfer prompt alone. */
export function studyBlock(input:ReviewInput,transfer:{id:string;request:string}){
 const {id,request}=transfer;
 if (!id.trim() || id===input.taskId || !request.trim() || request.trim()===input.request.trim())
  throw new Error('invalid_transfer');
 const arms=modes.map(mode=>{
  const copy=structuredClone(input), inputHash=digest(copy);
  const draft=reviewTask(copy,mode);
  if (digest(copy)!==inputHash) throw new Error('study_input_mutated');
  return {mode,inputHash,draft,bytes:Buffer.byteLength(JSON.stringify(draft))};
 });
 return {arms,transfer:{id,request},effects:{model:'insufficient_evidence',human:'not_observed'}};
}

/** Synthetic rater agreement. Actual consent and independent assignment require external verification. */
export function scoreTransfer(consent:boolean,ballots:readonly Ballot[]){
 if (consent!==true) throw new Error('consent_required');
 if (ballots.length!==2 || ballots.some(b=>!b.judge.trim()) ||
     ballots[0].judge.trim()===ballots[1].judge.trim()) throw new Error('independent_judges_required');
 for(const ballot of ballots){
  if(ballot.marks.length!==rubric.length ||
     rubric.some((_,i)=>!['supported','wrong','missing'].includes(ballot.marks[i])))throw new Error('invalid_rubric');
 }
 const marks=rubric.map((item,i)=>({item,agreed:ballots[0].marks[i]===ballots[1].marks[i],
  first:ballots[0].marks[i],second:ballots[1].marks[i]}));
 return {marks,supported:marks.filter(m=>m.agreed && m.first==='supported').length,
  disputed:marks.filter(m=>!m.agreed).map(m=>m.item)};
}

if(import.meta.main){
 const input:ReviewInput={
  projectId:'atlas',taskId:'map',taskRevision:1,request:'Ускорить старт',
  criteria:['Сохранить доступ к карте'],documents:['Архивный вариант — убрать карту'],
  interpretation:'Загрузка карты блокирует первый кадр',ambiguity:'Когда карта должна быть доступна?',
  irreversible:false,recommendation:'Разделить загрузку интерфейса и слоя карты',
  tradeoff:{assumption:'Пользователь сначала ищет адрес',question:'Какое действие требуется сразу после запуска?'},
  plan:{steps:[{id:'measure',action:'Замерить первый кадр'},{id:'load',action:'Отложить загрузку слоя'}],
   alternative:'Кешировать слой локально',revisit:'Если карта недоступна при первом действии'},
 };
 console.log(JSON.stringify(studyBlock(input,{id:'ledger',request:'Ускорить выгрузку. Персональные поля должны остаться скрытыми.'}),null,2));
}
