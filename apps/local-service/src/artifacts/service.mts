import {createHash,randomUUID} from 'node:crypto';
import type {LocalStore,StoredEntity} from '../storage/local-store.mts';
import type {ArtifactItem,ArtifactKind,ArtifactPage,ArtifactDocument} from '../../../../packages/contracts/artifacts/catalog.ts';
import {safePersistedText,safeVisibleValue,isHiddenMessage} from '../redaction/persisted.mts';
import {scanCheckedSources,readCheckedSource,assertSourceProject,inventoryForProject,type SourceProject} from '../code-index/sources.mts';
import {assertCurrentSourceProject} from '../project-inventory/scope.mts';
import {runtimeCheckId,taskPathReferences,sameRelativePath} from './references.mts';
import {createDocumentWriter,type DocumentWriterOptions} from './document-writer/service.mts';
import {assertDocumentMethodologyTask,decodeDocumentMethodologyLink} from './document-writer/methodology-link.mts';
const hash=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
function fail(code:string):never{throw Object.assign(new Error(code),{code});}
const text=(value:unknown):string|null=>typeof value==='string'?safePersistedText(value):null;
const ids=(value:unknown):string[]=>Array.isArray(value)?value.filter((x):x is string=>typeof x==='string').slice(0,200):[];
/** Sources stay authoritative. This bounded projection never executes checks or equates check outcomes with acceptance. */
export function createArtifactCatalog(store:LocalStore,graph?:{status(id:string):Promise<any>;graph(id:string,params:URLSearchParams):Promise<any>},writerOptions:DocumentWriterOptions={}){
 const writer=createDocumentWriter(store,writerOptions);
 const runtimeEntries=new Map<string,Map<string,{runId:string;operationId:string}>>();
 const sourceEntries=new Map<string,Map<string,{path:string;version:string}>>();
 const taskIndexes=new WeakMap<StoredEntity[],Map<string,StoredEntity>>();
 const snapshots=new Map<string,{scope:string;items:ArtifactItem[];at:string;until:number;bytes:number;reasons:string[]}>();
 async function project(id:string):Promise<SourceProject>{const p=await store.project(id);if(!p)fail('PROJECT_NOT_FOUND');await assertSourceProject(p);return {...p,id};}
 function taskPaths(row:StoredEntity):string[]{return taskPathReferences(row.data).map(reference=>reference.relativePath);}
 function relationships(rows:StoredEntity[],path:string,actualRevision:string|null):NonNullable<ArtifactItem['taskReferences']>{
  const values:NonNullable<ArtifactItem['taskReferences']>=[];
  for(const task of rows.filter(row=>row.kind==='task')){
   const refs=taskPathReferences(task.data).filter(reference=>sameRelativePath(reference.relativePath,path));if(!refs.length)continue;
   const stale=refs.find(reference=>reference.availability==='stale'||reference.revision&&reference.revision!==actualRevision),selected=stale??refs.find(reference=>reference.revision)??refs[0];
   values.push({taskId:task.id,relativePath:path,expectedRevision:selected.revision,actualRevision,state:actualRevision===null||selected.availability==='unavailable'?'unavailable':stale?'stale':selected.revision?'matching':'unknown'});
  }
  return values;
 }
 function item(row:StoredEntity,rows:StoredEntity[]):ArtifactItem{
  let taskIndex=taskIndexes.get(rows);if(!taskIndex){taskIndex=new Map(rows.filter(r=>r.kind==='task').map(r=>[r.id,r]));taskIndexes.set(rows,taskIndex);}
  const d=row.data,receipt=(d.receipt??{}) as any,check=row.kind==='evidence'||d.category==='manual_check',acceptance=d.category==='owner_acceptance';
  const kind:ArtifactKind=check?'check':acceptance?'acceptance':d.category==='document_proposal'?'proposal':(['document','task','session','message','comment'].includes(row.kind)?row.kind:'document') as ArtifactKind;
  const taskIds=[...new Set([...(row.kind==='task'?[row.id]:[]),...ids(d.taskIds),...((row.kind==='comment'||row.kind==='evidence')&&row.parentId&&taskIndex.has(row.parentId)?[row.parentId]:[]),...(text(d.taskId??receipt.taskId)?[String(d.taskId??receipt.taskId)]:[])])];
  const task=taskIds.map(id=>taskIndex!.get(id)).find(Boolean),pinned=d.taskRevision??receipt.taskRevision??receipt.targetRevision;
  return {id:row.id,kind,title:safePersistedText(row.title||row.id),preview:safePersistedText(row.body).slice(0,280),source:{path:text(d.sourceRelativePath??receipt.path),version:'entity:'+row.revision,observedAt:new Date().toISOString(),modifiedAt:row.updatedAt,state:'observed',origin:check?'runtime_receipt':'local_store'},taskIds,sessionIds:[...new Set([...ids(d.sessionIds),...(row.kind==='session'?[row.id]:row.kind==='message'&&row.parentId?[row.parentId]:[]),...(text(d.sessionId??receipt.sessionId)?[String(d.sessionId??receipt.sessionId)]:[])])],runIds:ids(d.runIds).concat(text(d.runId??receipt.runId)?[String(d.runId??receipt.runId)]:[]),coverage:row.coverage,status:safePersistedText(row.status),...(check?{check:{outcome:text(d.outcome??receipt.outcome??receipt.status??row.status)??'not_run',command:text(receipt.command??d.command),environment:safeVisibleValue(d.environment??receipt.environment??null),sourceVersion:text(d.sourceRevision??receipt.sourceRevision)??(typeof pinned==='number'?'task:'+pinned:null),scope:text(d.scope??receipt.scope),criteria:safeVisibleValue(d.criteria??receipt.criteria??null),stale:typeof pinned==='number'&&Boolean(task)&&task!.revision!==pinned,acceptance:'separate_owner_record_required' as const}}:{}),...(acceptance?{acceptance:{accepted:d.accepted===true,checkId:text(d.checkId)}}:{})};
 }
 function nativeCheck(row:StoredEntity,run:any,op:any,rows:StoredEntity[]):{item:ArtifactItem;body:string;redacted:boolean}{
  const publicReceipt={operationId:op.operationId,argv:op.argv??[],state:op.state,exitCode:op.exitCode??null,stdout:op.stdout??'',stderr:op.stderr??''},version=hash(publicReceipt),taskId=text(run.taskContext?.taskId??run.taskId),sessionId=text(run.sessionId),id=runtimeCheckId(row.projectId,row.id,op.operationId);
  const rawBody=JSON.stringify(publicReceipt,null,2),body=safePersistedText(rawBody),bound=rows.find(t=>t.id===taskId&&t.kind==='task'),pinned=run.taskContext?.revision,stale=typeof pinned==='number'&&Boolean(bound)&&bound!.revision!==pinned;return {item:{id,kind:'check',title:'Native command · '+op.operationId,preview:body.slice(0,280),source:{path:null,version,observedAt:new Date().toISOString(),modifiedAt:row.updatedAt,state:'observed',origin:'runtime_receipt'},taskIds:taskId?[taskId]:[],sessionIds:sessionId?[sessionId]:[],runIds:[row.id],coverage:'partial',status:op.state,check:{outcome:op.state==='completed'?(op.exitCode===0?'passed':'failed'):op.state,command:safePersistedText(JSON.stringify(op.argv??[])),environment:null,sourceVersion:text(run.workflowSnapshot?.definitionHash)??(run.taskContext?.revision?'task:'+run.taskContext.revision:null),scope:text(run.taskContext?.scopeDigest),criteria:safeVisibleValue(run.taskContext?.acceptanceCriteria??null),stale,sourceState:!bound||typeof pinned!=='number'?'unknown':stale?'stale':'matching',acceptance:'separate_owner_record_required'}},body,redacted:body!==rawBody};
 }
 async function collect(projectId:string,kind:string){
  const kinds=kind==='documents'?['document','task','run']:kind==='checks'?['document','evidence','task','run']:['document','task','session','message','comment','evidence','run'].includes(kind)?[...new Set([kind,'task','run'])]:undefined;
  const p=await project(projectId),rows=await store.artifactSummaryRows(projectId,kinds?{kinds:kinds as any}:{}),runtime=new Map<string,{runId:string;operationId:string}>(),tasks=rows.filter(r=>r.kind==='task'),found=await scanCheckedSources(p,new Set(['.md','.txt'])),sources=new Map<string,{path:string;version:string}>(),indexed:{item:ArtifactItem;search:string}[]=[],reasons=['host_and_external_sources_not_fetched'];let bytes=0,projectionBytes=0;
  const add=(value:{item:ArtifactItem;search:string})=>{const size=Buffer.byteLength(JSON.stringify(value));if(projectionBytes+size>6*1024*1024){reasons.push('artifact_projection_byte_limit');return;}projectionBytes+=size;indexed.push(value);};
  if(rows.some(row=>(row as any).bodyPreviewTruncated))reasons.push('persisted_body_preview_only_search');
  for(const row of rows){if(!['document','task','session','message','comment','evidence'].includes(row.kind)||row.kind==='message'&&isHiddenMessage(row))continue;const projected=item(row,rows);if(!(kind==='all'||kind==='documents'&&['document','proposal'].includes(projected.kind)||kind==='checks'&&['check','acceptance'].includes(projected.kind)||projected.kind===kind))continue;add({item:projected,search:safePersistedText(row.title+'\n'+row.body).toLowerCase()});}
  for(const row of rows){if(row.kind!=='run')continue;const run=row.data.appAgentRun as any;if(!run)continue;for(const op of (run.operations??[]).slice(0,200)){if(!['completed','declined','cancelled'].includes(op.state))continue;if(runtime.size>=1000){reasons.push('runtime_check_limit');break;}const value=nativeCheck(row,run,op,rows);runtime.set(value.item.id,{runId:row.id,operationId:op.operationId});if(kind==='all'||kind==='checks'||kind==='check')add({item:value.item,search:(value.item.title+' '+value.body).toLowerCase()});}}runtimeEntries.set(projectId,runtime);
  if(found.excluded.length)reasons.push('excluded_sources');
  for(const path of found.files){if(sources.size>=500){reasons.push('document_count_limit');break;}try{
    const file=await readCheckedSource(p,path,512*1024,{redactSensitive:true});bytes+=file.byteSize;if(bytes>8*1024*1024){reasons.push('document_byte_limit');break;}
    const id='file-'+hash([projectId,path]),content=safePersistedText(file.text),linked=tasks.filter(t=>taskPaths(t).some(reference=>sameRelativePath(reference,path))).map(t=>t.id);sources.set(id,{path,version:file.hash});
    add({item:{id,kind:'document',title:path,preview:content.slice(0,280),source:{path,version:file.hash,observedAt:new Date().toISOString(),modifiedAt:file.modifiedAt??null,state:'observed',origin:'workspace_file',rootIdentity:p.rootIdentity,policyVersion:file.policyVersion,fileRevision:file.fileRevision},taskIds:linked,taskReferences:relationships(tasks,path,file.hash),sessionIds:tasks.filter(t=>linked.includes(t.id)).flatMap(t=>ids(t.data.sessionIds)),runIds:[],coverage:'partial',status:'read_only'},search:(path+'\n'+content).toLowerCase()});
   }catch{reasons.push('unavailable_source');}}
  await assertSourceProject(p);await assertCurrentSourceProject(store,p);if(!sourceEntries.has(projectId)&&sourceEntries.size>=20){const oldest=sourceEntries.keys().next().value!;sourceEntries.delete(oldest);runtimeEntries.delete(oldest);}sourceEntries.set(projectId,sources);return {indexed,reasons:[...new Set(reasons)]};
 }
 async function catalog(projectId:string,query:URLSearchParams):Promise<ArtifactPage>{
  const limit=Number(query.get('limit')??50);if(!Number.isSafeInteger(limit)||limit<1||limit>100)fail('INVALID_PAGINATION');const q=safePersistedText(query.get('q')??'').toLowerCase();if(q.length>512)fail('INVALID_QUERY');const kind=query.get('kind')??'all',taskId=query.get('taskId')??'';
  const p=await project(projectId),inventory=await inventoryForProject(p).snapshot(p);
  const scope=JSON.stringify([projectId,q,kind,taskId,p.rootIdentity,inventory.policyVersion,inventory.revision]);let snapshot:any,offset=0,key='';
  if(query.has('cursor')){let cursor:any;try{cursor=JSON.parse(Buffer.from(query.get('cursor')!,'base64url').toString());}catch{fail('CURSOR_INVALID');}key=cursor.key;offset=cursor.offset;snapshot=snapshots.get(key);if(!snapshot||snapshot.scope!==scope||snapshot.until<Date.now())fail('CURSOR_STALE');if(!Number.isSafeInteger(offset)||offset<0||offset>snapshot.items.length)fail('CURSOR_INVALID');}
  else{for(const [key,s] of snapshots)if(s.until<Date.now())snapshots.delete(key);const result=await collect(projectId,kind);if(q&&graph&&kind==='all'){try{const status=await graph.status(projectId);if(status.revision){const page=await graph.graph(projectId,new URLSearchParams({revision:status.revision,query:q,limit:'100'}));for(const node of page.nodes)result.indexed.push({item:{id:node.id,kind:node.kind==='file'?'code_file':'symbol',title:node.name,preview:node.relativePath+' · '+node.scope,source:{path:node.relativePath,version:page.revision,observedAt:new Date().toISOString(),modifiedAt:null,state:page.state==='fresh'?'observed':'stale',origin:'code_index'},taskIds:[],sessionIds:[],runIds:[],coverage:'partial',status:page.state},search:(node.name+' '+node.relativePath).toLowerCase()});if(page.partial)result.reasons.push('code_search_partial');}else result.reasons.push('code_index_unavailable');}catch{result.reasons.push('code_index_unavailable');}}const selected=result.indexed.filter(row=>(kind==='all'||kind==='documents'&&['document','proposal'].includes(row.item.kind)||kind==='checks'&&['check','acceptance'].includes(row.item.kind)||row.item.kind===kind)&&(!q||row.search.includes(q))&&(!taskId||row.item.taskIds.includes(taskId))).map(row=>row.item);const bytes=Buffer.byteLength(JSON.stringify(selected));if(snapshots.size>=50||bytes>8*1024*1024||[...snapshots.values()].reduce((n,s)=>n+s.bytes,0)+bytes>32*1024*1024)fail('ARTIFACT_SNAPSHOT_BUSY');key=randomUUID();snapshot={scope,items:selected,at:new Date().toISOString(),until:Date.now()+15*60_000,bytes,reasons:result.reasons};snapshots.set(key,snapshot);}
  await assertCurrentSourceProject(store,p);return {items:snapshot.items.slice(offset,offset+limit),nextCursor:offset+limit<snapshot.items.length?Buffer.from(JSON.stringify({key,offset:offset+limit})).toString('base64url'):null,total:snapshot.items.length,coverage:'partial',reasons:snapshot.reasons,observedAt:snapshot.at};
 }
 async function read(projectId:string,id:string,version?:string):Promise<ArtifactDocument>{
  const p=await project(projectId),runtime=runtimeEntries.get(projectId)?.get(id);if(runtime){const row=await store.get(projectId,runtime.runId),run=row?.data.appAgentRun as any,op=run?.operations?.find((o:any)=>o.operationId===runtime.operationId);if(!row||!op)fail('DOCUMENT_NOT_FOUND');const value=nativeCheck(row,run,op,await store.projectEntities(projectId,{kinds:['task']}));if(version&&version!==value.item.source.version)return {item:value.item,body:null,outline:[],redacted:false,state:'stale',observedVersion:value.item.source.version};return {...value,outline:[],state:'available'};}
  const entry=sourceEntries.get(projectId)?.get(id);let selected:ArtifactItem,body:string,redacted=false;
  if(entry){
   const rows=await store.projectEntities(projectId,{kinds:['task']}),links=relationships(rows,entry.path,null);
   const source={path:entry.path,version:version??entry.version,observedAt:new Date().toISOString(),modifiedAt:null,state:'observed' as const,origin:'workspace_file' as const,rootIdentity:p.rootIdentity,policyVersion:inventoryForProject(p).policyVersion};selected={id,kind:'document',title:entry.path,preview:'',source,taskIds:links.map(reference=>reference.taskId),taskReferences:links,sessionIds:[],runIds:[],coverage:'partial',status:'read_only'};
   try{const file=await readCheckedSource(p,entry.path,512*1024,{redactSensitive:true});selected.taskReferences=relationships(rows,entry.path,file.hash);if(file.hash!==source.version)return {item:{...selected,source:{...source,state:'stale'}},body:null,outline:[],redacted:false,state:'stale',observedVersion:file.hash};body=safePersistedText(file.text);redacted=body!==file.text||file.redacted===true;selected.source.modifiedAt=file.modifiedAt??null;selected.source.fileRevision=file.fileRevision;await assertCurrentSourceProject(store,p);}catch{return {item:{...selected,source:{...source,state:'unavailable'}},body:null,outline:[],redacted:false,state:'unavailable'};}
   selected.sessionIds=rows.filter(t=>selected.taskIds.includes(t.id)).flatMap(t=>ids(t.data.sessionIds));
  }else{const row=await store.artifactDocumentRow(projectId,id);if(!row||!['document','task','session','message','comment','evidence'].includes(row.kind)||row.kind==='message'&&isHiddenMessage(row))fail('DOCUMENT_NOT_FOUND');const rows=await store.projectEntities(projectId,{kinds:['task']});if(Buffer.byteLength(row.body)>512*1024)fail('DOCUMENT_TOO_LARGE');selected=item(row,rows);if(version&&version!==selected.source.version)return {item:selected,body:null,outline:[],redacted:false,state:'stale',observedVersion:selected.source.version};body=safePersistedText(row.body);redacted=body!==row.body;
   if(row.data.category==='document_proposal'){const d=row.data;let state:any=d.applyState??'staged';if(state==='staged'){try{const pin=d.targetSource as any;if(pin?.origin==='workspace_file'&&pin.rootIdentity===p.rootIdentity){const known=sourceEntries.get(projectId)??new Map();known.set(String(d.targetId),{path:pin.path,version:pin.rawHash});sourceEntries.set(projectId,known);}const target=await read(projectId,String(d.targetId),String(d.targetVersion));if(target.state!=='available')state='stale';}catch{state='stale';}}return {item:selected,body,outline:[],redacted,state:'available',proposal:{before:safePersistedText(String(d.before??'')),after:body,targetId:String(d.targetId),targetVersion:String(d.targetVersion),state,applied:state==='applied',accepted:false,...(d.documentOperation?{operation:d.documentOperation as any}:{}),...(d.documentApply?{apply:d.documentApply as any}:{})}};}}
  const outline=body.split(/\r?\n/).flatMap((line,i)=>{const m=/^(#{1,6})\s+(.+)$/.exec(line);return m?[{level:m[1].length,text:m[2].slice(0,200),line:i+1}]:[]}).slice(0,200);return {item:selected,body,outline,redacted,state:'available'};
 }
 async function preview(projectId:string,input:any){
  if(typeof input.body!=='string'||Buffer.byteLength(input.body)>512*1024||safePersistedText(input.body)!==input.body)fail('DOCUMENT_PROPOSAL_INVALID');
  const document=await read(projectId,input.documentId,input.sourceVersion);
  if(document.item.kind!=='document'||document.state!=='available')fail('DOCUMENT_PROPOSAL_STALE');
  const methodology=input.methodology===undefined?undefined:decodeDocumentMethodologyLink(input.methodology);
  if(methodology){
   assertDocumentMethodologyTask(methodology,await store.get(projectId,methodology.taskId));
   if(!document.item.taskIds.includes(methodology.taskId))fail('DOCUMENT_METHODOLOGY_SCOPE_CONFLICT');
  }
  const material=[projectId,input.documentId,document.item.source.version,input.body];
  if(methodology)material.push(methodology);
  return {documentId:input.documentId,sourceVersion:document.item.source.version,before:document.body,after:input.body,
   previewDigest:hash(material),applied:false,policy:'staged_only',...(methodology?{methodology,writer:'document_apply' as const}:{})};
 }
 return {catalog,read,preview,...writer,
  async saveProposal(projectId:string,actorId:string,input:any){
   if(typeof input.idempotencyKey!=='string'||input.idempotencyKey.length>200||!Number.isSafeInteger(input.epoch))fail('DOCUMENT_PROPOSAL_INVALID');
   const methodology=input.methodology===undefined?undefined:decodeDocumentMethodologyLink(input.methodology);
   const material=[input.documentId,input.sourceVersion,input.body,input.previewDigest];
   if(methodology)material.push(methodology);
   const id='doc-proposal-'+hash([projectId,input.idempotencyKey]),requestHash=hash(material);
   const old=await store.get(projectId,id);
   if(old){if(old.data.requestHash!==requestHash)fail('IDEMPOTENCY_CONFLICT');return {id,staged:true,replayed:true};}
   const plan=await preview(projectId,input);
   if(plan.previewDigest!==input.previewDigest)fail('DOCUMENT_PROPOSAL_STALE');
   const target=await read(projectId,input.documentId,input.sourceVersion);
   if(target.state!=='available')fail('DOCUMENT_PROPOSAL_STALE');
   const source=target.item.source;
   const targetSource=source.origin==='workspace_file'
    ? {origin:'workspace_file',path:source.path,rootIdentity:source.rootIdentity,policyVersion:source.policyVersion,fileRevision:source.fileRevision,rawHash:source.version}
    : {origin:'local_store',entityId:input.documentId,entityRevision:Number(source.version.slice('entity:'.length))};
   await store.stageDocumentProposal({projectId,actorId,expectedAuthorityEpoch:input.epoch,idempotencyKey:input.idempotencyKey,changes:[{
    expectedRevision:0,entity:{id,kind:'document',title:'Proposal: '+target.item.title,body:input.body,
     data:{category:'document_proposal',targetId:input.documentId,targetVersion:plan.sourceVersion,targetSource,before:plan.before,
      requestHash,taskIds:target.item.taskIds,...(methodology?{methodology}:{})}},
   }]});
   return {id,staged:true,replayed:false};
  },
 };
}
