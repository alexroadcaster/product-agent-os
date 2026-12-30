import {createHash} from 'node:crypto';
import type {TaskSnapshot} from '../../../../packages/contracts/sessions/task-snapshot.ts';

const digest=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');

/** Trusted local caller supplies the actor. Only opaque references cross the plugin boundary.
 * A second label for one source is still one observation. Never export decisions as training signals.
 */
export function learningInput(snapshot:TaskSnapshot,actorId:string){
  const {memory,goal,exceptions,checks,taskId,taskSpecRevision}=snapshot;
  if(!actorId.trim() || !memory || memory.mode==='decisions' || !goal || !taskSpecRevision ||
     snapshot.schemaVersion!=='paos_task_snapshot_v1' || snapshot.coverage!=='observed' ||
     snapshot.gaps.length || snapshot.recovery || !snapshot.sourceRevision)
    throw new Error('MEMORY_INPUT_UNAVAILABLE');
  const project=memory.projectRef;
  return {
    schema:'paos_learning_input_v1',project,
    actor:digest([project,actorId]),
    task:digest([project,taskId,taskSpecRevision]),
    constraints:digest([goal,exceptions,checks.map(row=>row.criterion),snapshot.sourceRevision,
      snapshot.decisions,memory.decisions.map(row=>[row.sourceId,row.sourceRevision])]),
    observations:memory.notes.map(({topic,sourceId,sourceRevision})=>({
      topic:digest([project,topic]),source:digest([project,sourceId]),revision:sourceRevision,
    })),
  };
}
