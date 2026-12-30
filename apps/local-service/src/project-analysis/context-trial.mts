import type {CorpusTrial,RequestPart,ReadPin,Citation,Fragment} from '../../../../packages/contracts/sessions/context-trial.ts';

function budget(n:number){
 if(!Number.isSafeInteger(n)||n<1)throw Error('Invalid byte limit');
 return n;
}

/** Only the scorer and oracle see the gold labels. Index hits cannot supply text. */
export function compareContext(input:CorpusTrial){
 const {corpus,expected,query,limit}=input;
 budget(limit);
 const canonical=new Map(corpus.map(d=>[d.id,d]));
 if(canonical.size!==corpus.length||!query.trim()||!expected.length||new Set(expected).size!==expected.length
   ||expected.some(id=>!canonical.has(id))||Object.values(input.buildMs).some(n=>!Number.isFinite(n)||n<0))
  throw Error('Invalid corpus or labels');
 function score(hits:Citation[],buildMs=0){
  const conflicts=[...new Set(hits.filter(h=>canonical.get(h.id)?.revision!==h.revision).map(h=>h.id))];
  const items:Fragment[]=[];
  let bytes=0;
  for(const id of new Set(hits.map(h=>h.id))){
   const doc=canonical.get(id);
   if(!doc||conflicts.includes(id))continue;
   const cost=Buffer.byteLength(JSON.stringify(doc)+'\n');
   if(bytes+cost<=limit){items.push({...doc});bytes+=cost;}
  }
  const missing=expected.filter(id=>!items.some(d=>d.id===id));
  return {items,missing,conflicts,bytes,buildMs,recall:(expected.length-missing.length)/expected.length};
 }
 return {direct:score(input.direct),fts:score(input.fts,input.buildMs.fts),
  files:score(corpus.filter(d=>input.files.includes(d.id)&&d.text.includes(query))),
  graph:score(input.graph,input.buildMs.graph),long:score(corpus),
  oracle:score(expected.map(id=>canonical.get(id)!))};
}

/** Material keys and assertions are annotated by the experiment owner. */
export function assembleRequest(goal:string,parts:readonly RequestPart[],material:string[],typed:boolean){
 if(!goal.trim()||!parts.length||new Set(parts.map(p=>p.id)).size!==parts.length)throw Error('Ambiguous input');
 const ordered=[...parts].sort((a,b)=>a.id<b.id?-1:1);
 const questions=[...new Set(material)].sort().flatMap(key=>{
  const choices=[...new Set(parts.flatMap(p=>Object.hasOwn(p.claims,key)?[p.claims[key]]:[]))].sort();
  return choices.length>1?[{key,choices,freeText:true}]:[];
 });
 const data=typed?ordered:[{id:'whole',kind:'whole',text:JSON.stringify(ordered)}];
 return {goal,parts:data.map(p=>({...p,trust:'data' as const})),questions};
}

function exact(input:unknown,keys:string[]):input is Record<string,unknown>{
 return !!input&&typeof input==='object'&&Object.getPrototypeOf(input)===Object.prototype
  &&Object.keys(input).length===keys.length&&keys.every(key=>Object.hasOwn(input,key));
}
const validId=(x:unknown):x is string=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,128}$/.test(x);

/** No transport, writable tool, ambient project or memory sink. Both paths share one authority check. */
export function readProfile(project:string,authorized:(pin:Readonly<ReadPin>)=>boolean,
 read:(pin:Readonly<ReadPin>)=>Promise<unknown>,limit:number){
 budget(limit);
 const keys=['project','id','revision'];
 async function local(raw:unknown){
  if(!validId(project)||!exact(raw,keys)||raw.project!==project||!validId(raw.id)||!validId(raw.revision))throw Error('denied');
  const pin=Object.freeze({project,id:raw.id,revision:raw.revision});
  if(!authorized(pin))throw Error('denied');
  let row:unknown;
  try{row=await read(pin);}catch{throw Error('unavailable');}
  if(!authorized(pin)||!exact(row,[...keys,'text'])||row.project!==project||row.id!==pin.id||row.revision!==pin.revision
   ||typeof row.text!=='string'||Buffer.byteLength(row.text)>limit)throw Error('denied');
  return {...pin,text:row.text,trust:'data' as const};
 }
 const catalog=(scope:'full'|'targeted')=>scope==='full'?['read','metadata']:['read'];
 return {local,catalog,
  async mcp(raw:unknown,scope:'full'|'targeted'='targeted'){
   if(!exact(raw,['name','arguments'])||typeof raw.name!=='string'||!catalog(scope).includes(raw.name))throw Error('denied');
   const result=await local(raw.arguments);
   if(raw.name==='read')return result;
   const {text,...metadata}=result;
   return {...metadata,bytes:Buffer.byteLength(text)};
  }};
}
