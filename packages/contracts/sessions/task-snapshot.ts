import type {claimTable} from '../artifacts/claim-table.ts';
import type {MethodologyEvidenceView} from '../methodology-workspace.ts';

export type MemoryMode='notes'|'decisions'|'both';
type MemoryRef={topic:string;sourceId:string;sourceRevision:number;title:string};
export type TaskMemory={projectRef:string;mode:MemoryMode;revision:number;notes:MemoryRef[];decisions:(MemoryRef & {status:'accepted'})[]};
export type SnapshotSelection=Readonly<{
  memory?:MemoryMode;
  taskId:string;
  profileId:string;
  decisionIds?:readonly string[];
  byteLimit?:number;
}>;
export type TaskSnapshot={
  schemaVersion:'paos_task_snapshot_v1';
  projectId:string;taskId:string;taskRevision:number|null;taskSpecRevision:string|null;
  sourceRevision:string|null;authorityEpoch:number|null;
  byteLimit:number;coverage:'observed'|'partial';
  gaps:('scope_changed'|'missing_source'|'excluded_source'|'decision_unavailable'|'bounded_history'|'byte_limit'|'goal_missing'|'memory_unavailable')[];
  memory?:TaskMemory;
  goal:string|null;exceptions:string[];
  decisions:{id:string;revision:number;response:'accept'|'return'|'answer'}[];
  checks:ReturnType<typeof claimTable>;
  recovery:MethodologyEvidenceView['recovery'];
};

export type ResumeCause='compaction'|'new_session'|'model_change'|'interruption';

/** The next step is advice for review. A continuation never requests a retry or grants permission. */
export function continuation(snapshot:TaskSnapshot,cause:ResumeCause) {
  const pending=snapshot.checks.filter(row=>row.status!=='passed').map(row=>row.id);
  const next=snapshot.recovery?'reconcile':snapshot.coverage==='partial'?'refresh_scope':
    pending.length?'review_open':'review_acceptance';
  return {cause,snapshot,pending,next} as const;
}
