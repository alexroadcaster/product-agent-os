import type {LocalStore} from '../storage/local-store.mts';
import type {TaskSnapshot,SnapshotSelection} from '../../../../packages/contracts/sessions/task-snapshot.ts';
import {sameProjectFreshness} from '../../../../packages/contracts/project-freshness.ts';
import {claimTable} from '../../../../packages/contracts/artifacts/claim-table.ts';
import {decodeTaskProfile} from '../../../../packages/contracts/issues/task-profile.ts';
import {currentMethodologyScope,readMethodologyEvidence} from '../project-analysis/methodology-evidence.mts';
import {safeVisibleValue} from '../redaction/persisted.mts';
import {TASK_CONTEXT_BYTES} from '../runtime/task-goal.mts';
import {readTaskMemory} from '../decisions/task-memory.mts';

function fail(code:string):never {throw Object.assign(new Error(code),{code});}
const size=(value:unknown)=>Buffer.byteLength(JSON.stringify(value));

/** Recover references only from the requested local decisions. Never import answer text or grants. */
async function decisionRefs(store:LocalStore,ids:readonly string[],scope:Awaited<ReturnType<typeof currentMethodologyScope>>){
  const refs:TaskSnapshot['decisions']=[];
  for(const id of ids){
    const row=await store.get(scope.project.id,id), d=row?.data;
    if(!row || row.deleted || row.kind!=='settings' || row.id!==id || row.projectId!==scope.project.id ||
       d?.category!=='paos_decision' || d.source!=='local_owner' || d.projectId!==scope.project.id ||
       d.id!==id || d.taskId!==scope.task.id || d.scopeHash!==scope.taskSpecRevision ||
       d.authorityEpoch!==scope.project.authorityEpoch || d.rootIdentity!==scope.project.rootIdentity ||
       d.state!=='resolved' || d.delivery!=='not_applicable')continue;
    if((d.kind==='product' && (d.response==='accept'||d.response==='return')) ||
       (d.kind==='clarification' && d.response==='answer')){
      refs.push({id,revision:row.revision,response:d.response});
    }
  }
  return refs;
}

/** Optimistic local read. Never cache the block or use it in place of the execution preflight. */
export async function readTaskSnapshot(store:LocalStore,projectId:string,selection:SnapshotSelection,now=Date.now):Promise<TaskSnapshot>{
  const {taskId,profileId,byteLimit=TASK_CONTEXT_BYTES,decisionIds=[]}=selection;
  if(!Number.isSafeInteger(byteLimit)||byteLimit<512||byteLimit>TASK_CONTEXT_BYTES||
      !profileId.trim()||!taskId.trim()||!projectId.trim()||decisionIds.length>32||
      decisionIds.some(id=>typeof id!=='string'||!id.trim()||id.length>200))fail('INVALID_TASK_SNAPSHOT');
  const ids=[...new Set(decisionIds)];
  const empty:TaskSnapshot={
    schemaVersion:'paos_task_snapshot_v1',projectId,taskId,taskRevision:null,taskSpecRevision:null,
    sourceRevision:null,authorityEpoch:null,byteLimit,coverage:'partial',gaps:['scope_changed'],
    goal:null,exceptions:[],decisions:[],checks:[],recovery:null,
  };
  if(size(empty)>byteLimit)fail('INVALID_TASK_SNAPSHOT');
  try{
    // Stream generation and source fingerprints do not include the authority epoch.
    const initialProject=await store.project(projectId);
    if(!initialProject || initialProject.id!==projectId)fail('TASK_NOT_FOUND');
    const start=await store.projectFreshness(projectId);
    const evidence=await readMethodologyEvidence(store,projectId,taskId,undefined,profileId);
    const scope=await currentMethodologyScope(store,projectId,taskId);
    const {task,project,sourceRevision,taskSpecRevision,sourceStates}=scope;
    const decisions=await decisionRefs(store,ids,scope);
    const recalled=selection.memory===undefined?null:await readTaskMemory(store,scope,selection.memory,now);
    const end=await store.projectFreshness(projectId);
    const finalProject=await store.project(projectId);
    if(finalProject?.id!==projectId || initialProject.authorityEpoch!==project.authorityEpoch ||
       finalProject.authorityEpoch!==project.authorityEpoch ||
       start.projectId!==projectId || !sameProjectFreshness(start,end) || evidence.taskRevision!==task.revision ||
       evidence.taskSpecRevision!==taskSpecRevision || evidence.sourceRevision!==sourceRevision ||
       project.rootIdentity!==end.rootIdentity)return empty;

    const profile=decodeTaskProfile(task.data);
    if(profile.projectId!==projectId||profile.id!==taskId)fail('TASK_NOT_FOUND');
    const gaps:TaskSnapshot['gaps']=[];
    if(recalled?.unavailable)gaps.push('memory_unavailable');
    const goal=profile.productValue.trim() || null;
    if(!goal)gaps.push('goal_missing');
    if(sourceStates.includes('missing'))gaps.push('missing_source');
    if(sourceStates.includes('excluded'))gaps.push('excluded_source');
    if(ids.length!==decisions.length)gaps.push('decision_unavailable');
    if(evidence.coverage==='bounded_history')gaps.push('bounded_history');
    const snapshot:TaskSnapshot=safeVisibleValue({
      ...empty,...(recalled?{memory:recalled.memory}:{}),goal,exceptions:[...profile.risks],decisions,taskRevision:task.revision,
      taskSpecRevision,sourceRevision,authorityEpoch:project.authorityEpoch,
      checks:claimTable(evidence),recovery:evidence.recovery,gaps,coverage:gaps.length?'partial':'observed',
    });
    return size(snapshot)>byteLimit?{...empty,gaps:['byte_limit']}:snapshot;
  }catch(error){
    if((error as {code?:string}).code==='PROJECT_SCOPE_STALE')return empty;
    throw error;
  }
}
