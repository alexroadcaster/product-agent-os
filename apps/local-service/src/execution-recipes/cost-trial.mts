import type {RuntimeRoute} from '../runtime/route-selector.ts';

type Step='solve'|'review'|'repair';
type Signal='passed'|'failed'|'self_report';
function amount(n:number){
 if(!Number.isFinite(n)||n<0)throw Error('Invalid measurement');
 return n;
}

/** Fast, standard and deep are replay policies, never production scheduling instructions. */
export function depth(snapshot:string,mode:'direct'|'fixed'|'adaptive',limit:number,cancelled:()=>boolean,
 observe:(step:Step,index:number)=>Signal){
 if(!snapshot||!Number.isSafeInteger(limit)||limit<1)throw Error('Invalid budget');
 const steps:Step[]=[];
 let stop='limit';
 while(steps.length<limit){
  if(cancelled()){stop='cancelled';break;}
  const step=steps.length===0?'solve':mode==='adaptive'?'repair':'review';
  steps.push(step);
  const result=observe(step,steps.length-1);
  if(result==='passed'){stop='verified';break;}
  if(result!=='failed'){stop='unverified';break;}
  if(mode==='direct'||(mode==='fixed'&&steps.length===2)){stop='failed';break;}
 }
 return {snapshot,steps,stop,overhead:steps.length-1};
}

export function depthMetrics(rows:ReturnType<typeof depth>[],elapsedMs:number[]){
 if(!rows.length||rows.length!==elapsedMs.length)throw Error('Missing measurement');
 const times=elapsedMs.map(amount).sort((a,b)=>a-b);
 return {verified:rows.filter(row=>row.stop==='verified').length,
  overhead:rows.reduce((sum,row)=>sum+row.overhead,0),p95:times[Math.ceil(times.length*.95)-1]};
}

export type Work={
 worker:string;scope:readonly string[];commit:readonly string[];replaces?:string;
 cost:number;ms:number;handoff:number;state:'interrupted'|'cancelled'|'done';
};

/** Logical timestamps only. Each commit ID names one operation within the same task. */
export function delegate(mode:'single'|'serial'|'parallel',rows:Work[],review:{cost:number;ms:number}){
 const seen=new Map<string,Work>(),resumed=new Set<string>(),writes=new Set<string>();
 const busyUntil=new Map<string,number>(),finished=new Map<string,number>();
 let cost=0,elapsed=0,duplicates=0,conflicts=0,cancelled=false;
 for(const row of rows){
  if(cancelled)throw Error('cancelled');
  if(!row.worker||seen.has(row.worker)||!row.scope.length||row.commit.some(key=>!row.scope.includes(key)))
   throw Error('invalid scope');
  let earliest=0;
  if(row.replaces!==undefined){
   const prior=seen.get(row.replaces);
   if(!prior||prior.state!=='interrupted'||resumed.has(prior.worker))throw Error('invalid predecessor');
   if(row.scope.some(path=>!prior.scope.includes(path)))throw Error('expanded scope');
   earliest=finished.get(prior.worker)!;
   resumed.add(prior.worker);
  }
  const available=Math.max(0,...row.scope.map(key=>busyUntil.get(key)??0));
  if(mode==='parallel'&&available>earliest)conflicts++;
  const start=mode==='parallel'?Math.max(available,earliest):elapsed;
  const end=start+amount(row.ms)+(mode==='single'?0:amount(row.handoff));
  for(const key of row.scope)busyUntil.set(key,end);
  for(const key of row.commit){
   if(writes.has(key))duplicates++;
   else writes.add(key);
  }
  seen.set(row.worker,row);finished.set(row.worker,end);
  elapsed=Math.max(elapsed,end);cost+=amount(row.cost);
  cancelled=row.state==='cancelled';
 }
 const pending=[...seen.values()].filter(w=>w.state==='interrupted'&&!resumed.has(w.worker)).map(w=>w.worker);
 const reviewed=!cancelled&&!pending.length&&rows.length>0;
 return {writes:[...writes],duplicates,conflicts,cancelled,pending,reviewed,
  elapsed:elapsed+(reviewed?amount(review.ms):0),cost:cost+(reviewed?amount(review.cost):0)};
}

type Charge={route:RuntimeRoute;actual:string;uncached:number;cached:number;accepted:boolean};
type HeldOut={id:string;kind:string;split:'heldout';route:RuntimeRoute;traces:Record<string,readonly Charge[]>};

/** Cached and uncached fields are separate charges in the same units, including failed attempts. */
export function routeCosts(rows:HeldOut[],baseline:string,policy:Record<string,string>){
 const classes:Record<string,{total:number;accepted:number;cost:number}>=Object.create(null);
 const seen=new Set<string>(),actual:string[]=[];
 let missing=0,cost=0,accepted=0;
 for(const row of rows){
  if(!row.id||row.split!=='heldout'||seen.has(row.id))throw Error('invalid or duplicate holdout');
  seen.add(row.id);
  const bucket=classes[row.kind]??={total:0,accepted:0,cost:0};
  bucket.total++;
  const model=Object.hasOwn(policy,row.kind)?policy[row.kind]:baseline;
  const trace=Object.hasOwn(row.traces,model)?row.traces[model]:undefined;
  if(!trace?.length){missing++;continue;}
  for(const [i,step] of trace.entries()){
   if(!model||step.actual!==model||step.route!==row.route||typeof step.accepted!=='boolean'
    ||(step.accepted&&i!==trace.length-1))throw Error('route or model mismatch');
   actual.push(step.actual);
   const charge=amount(step.uncached)+amount(step.cached);
   cost+=charge;bucket.cost+=charge;
   if(step.accepted){accepted++;bucket.accepted++;}
  }
 }
 return {classes,cost,accepted,calls:actual.length,actual,missing,perAccepted:accepted&&!missing?cost/accepted:null};
}
