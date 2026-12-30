/** Offline composition only. Aggregate task status cannot prove a model-specific win. */
import {isDeepStrictEqual} from 'node:util';
import {readFile} from 'node:fs/promises';
import type {TaskSnapshot} from '../../packages/contracts/sessions/task-snapshot.ts';

const candidates=['GPT-6.2 Sol','Claude Opus 4.8'];
const classes=['simple_edit','architecture','mixed_documents','resume','transfer','changed_constraint'];
type Effect={id:string;effect:string};

export function decisionMatrix(effects:Effect[]){
 const expected=Array.from({length:22},(_,i)=>'PAOS-NF-'+String(i+3).padStart(2,'0'));
 if(effects.length!==expected.length||expected.some(id=>!effects.some(e=>e.id===id)))throw Error('missing mechanism');
 if(effects.some(e=>e.effect!=='insufficient_evidence'))throw Error('unscoped effect requires per-model evidence');
 return candidates.flatMap(model=>classes.flatMap(kind=>effects.map(({id,effect})=>({
  model,kind,id,effect,release:'hold',human:'not_observed',cost:null,activeMinutes:null,accepted:null,
 }))));
}

type Flag='NF03'|'NF11';
type Result={route:unknown;context:{title:string;productValue?:string};snapshot:TaskSnapshot};
const plan:[string,Flag[]][]=[
 ['baseline',[]],['minimal_candidate',['NF03']],['combined',['NF03','NF11']],
 ['without_goal',['NF11']],['without_memory',['NF03']],['rollback',[]],
];

/** Require a positive delivery in each selected arm and exact source/authority equality throughout. */
export async function compareArms(run:(flags:readonly Flag[])=>Promise<Result>){
 const arms:{arm:string;result:Result}[]=[];
 let goal:string|undefined,memory:TaskSnapshot['memory'];
 for(const [arm,flags] of plan){
  const result=structuredClone(await run([...flags]));
  const {context,snapshot,route}=result;
  if(route!=='codex_app_agent'||snapshot.coverage!=='observed'||!snapshot.sourceRevision||
   !snapshot.decisions.some(d=>d.response==='accept'))throw Error('scope drift');
  if(flags.includes('NF03')){
   if(!context.productValue?.trim())throw Error('goal delivery');
   goal??=context.productValue;
  }
  if(flags.includes('NF11')){
   const refs=snapshot.memory?.decisions;
   if(snapshot.memory?.mode!=='decisions'||!refs?.length||refs.some(ref=>!snapshot.decisions.some(d=>
    d.response==='accept'&&d.id===ref.sourceId&&d.revision===ref.sourceRevision)))throw Error('memory delivery');
   memory??=snapshot.memory;
  }
  const baseline=arms[0]?.result??result;
  if(!arms.length&&('productValue' in context||'memory' in snapshot))throw Error('baseline drift');
  const expected={route:baseline.route,
   context:{...baseline.context,...(flags.includes('NF03')?{productValue:goal}:{})},
   snapshot:{...baseline.snapshot,...(flags.includes('NF11')?{memory}:{})}};
  if(!isDeepStrictEqual(result,expected))throw Error('unexpected drift');
  arms.push({arm,result});
 }
 return {arms,technical:'passed',human:'not_observed',recommendation:'hold',winner:null};
}

if(import.meta.main){
 const file=new URL('../../docs/planning/neural-flow-integration.json',import.meta.url);
 const {tasks}=JSON.parse(await readFile(file,'utf8'));
 const rows=tasks.slice(2,24).map((r:{id:string;model_effect:string})=>({id:r.id,effect:r.model_effect}));
 process.stdout.write(JSON.stringify(decisionMatrix(rows),null,2)+'\n');
}
