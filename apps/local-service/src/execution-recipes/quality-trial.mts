import type {MethodologyCheckPin} from '../project-analysis/methodology-evidence.mts';

type Outcome='passed'|'failed'|'unavailable';
type Observation={pin:MethodologyCheckPin;technical:Outcome;elapsedMs:number};

/** Synthetic observer only. No route from these results to native receipts or task status. */
export function verifyMenu(pin:MethodologyCheckPin,expected:string[],observe:()=>[string[],string[]]):Observation{
 const start=performance.now();
 let technical:Outcome='unavailable';
 if(!expected.length||new Set(expected).size!==expected.length)throw Error('Invalid reference');
 try{
  const views=observe();
  if(views.length===2&&Array.isArray(views[0])&&Array.isArray(views[1])){
   technical=views.every(ids=>ids.length===expected.length&&expected.every(id=>ids.includes(id)))?'passed':'failed';
  }
 }catch{/* Absent observation is distinct from an observed failure. */}
 return {pin:{...pin},technical,elapsedMs:performance.now()-start};
}

export function evaluateReceipt(current:MethodologyCheckPin,row:Observation,authorPassed:boolean,manual:boolean|null){
 const technical=current.inputDigest===row.pin.inputDigest&&current.environmentRevision===row.pin.environmentRevision
  &&current.sourceRevision===row.pin.sourceRevision&&current.criterionId===row.pin.criterionId?row.technical:'stale';
 return {criterion:current.criterionId,revision:current.sourceRevision,technical,manual,authorPassed,
  falseCompletion:authorPassed&&technical==='failed',elapsedMs:row.elapsedMs};
}

type Attempt={id:string;failures:string[]};
function checkLimit(limit:number){
 if(!Number.isSafeInteger(limit)||limit<1)throw Error('Invalid trial limit');
}

/** Replay independent grader observations. A blind control gets exactly one extra chance within budget. */
export function correct(mode:'none'|'blind'|'signal',limit:number,attempt:(index:number,signal:string[])=>Attempt){
 checkLimit(limit);
 const history:(Attempt|null)[]=[],seen=new Set<string>();
 let signal:string[]=[],selected:string|null=null,spoiledAttempts=0,stop='limit';
 while(history.length<limit){
  let row:Attempt;
  try{row=structuredClone(attempt(history.length,signal));}
  catch{history.push(null);stop='unavailable';break;}
  history.push(row);
  if(!row.failures.length)selected??=row.id;
  else if(selected!==null)spoiledAttempts++;
  if(mode==='none'||(mode==='blind'&&history.length===2)){stop='control';break;}
  if(mode==='blind')continue;
  if(selected!==null){stop='verified';break;}
  signal=[...new Set(row.failures.filter(f=>!seen.has(f)))];
  if(!signal.length){stop='no_new_signal';break;}
  for(const fault of signal)seen.add(fault);
 }
 return {history,stop,selected,spoiledAttempts,calls:history.length,rescued:!!history[0]?.failures.length&&selected!==null};
}

type ReviewSpec={task:string;revision:string;testDigest:string;budget:number};
export function reviewPacket(spec:ReviewSpec,arm:'none'|'author'|'fresh_same'|'fresh_other'){
 const {task,revision,testDigest,budget}=spec;
 checkLimit(budget);
 if(!task||!revision||!testDigest)throw Error('Incomplete review');
 if(arm==='none')return null;
 return Object.freeze({task,revision,testDigest,budget,access:'read',context:arm==='author'?'existing':'fresh',
  model:arm==='fresh_other'?'other':'same'});
}

export function scoreReview(seeds:string[],reports:{id:string;disputed:boolean}[],
 decisions:Record<string,'confirmed'|'rejected'>,filter:boolean){
 if(!seeds.length||new Set(seeds).size!==seeds.length)throw Error('Invalid seeds');
 const ids=[...new Set(reports.map(r=>r.id))];
 const pending=[...new Set([...ids,...seeds])].filter(id=>!Object.hasOwn(decisions,id)||
  !['confirmed','rejected'].includes(decisions[id]));
 const visible=ids.filter(id=>!filter||pending.includes(id)||decisions[id]!=='rejected');
 const actual=seeds.filter(id=>decisions[id]==='confirmed');
 const missed=actual.filter(id=>!ids.includes(id));
 const disputed=reports.filter(r=>r.disputed&&pending.includes(r.id)).map(r=>r.id);
 return {pending,visible,disputed,missed,complete:!pending.length,
  recall:!pending.length&&actual.length?(actual.length-missed.length)/actual.length:null,
  falseAlarms:visible.filter(id=>decisions[id]==='rejected').length};
}

const instructions={
 targeted:'Open the menu and check visible entry IDs.',
 general:'Review the output for correctness.',
 irrelevant:'Use consistent spacing in release notes.',
};

/** A scripted process trace for the four arms, never a host Skill activation claim. */
export function skillTrial(arm:string,target:string,inspect:()=>string[]){
 const rules=['read_only','require_evidence'],events:string[]=[];
 let result:Outcome='unavailable',extras=0,text='';
 if(arm!=='current'){
  if(!Object.hasOwn(instructions,arm))throw Error('Unknown trial');
  events.push('discovered');
  if(arm!=='targeted'||target==='menu'){
   events.push('selected');
   text=instructions[arm as keyof typeof instructions].padEnd(Math.max(...Object.values(instructions).map(s=>s.length)));
   extras++;
   if(arm==='targeted'){
    const items=inspect();
    result=items.length===1&&items[0]==='home'?'passed':'failed';
    events.push('applied');
   }
  }
 }
 return {rules,events,extras,bytes:Buffer.byteLength(text),text,result};
}
