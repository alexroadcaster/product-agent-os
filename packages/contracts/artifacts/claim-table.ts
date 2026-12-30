import type {MethodologyEvidenceView} from '../methodology-workspace.ts';

/** A technical observation belongs to one criterion. This projection never accepts a task. */
export function claimTable(view:MethodologyEvidenceView) {
  return view.criteria.map(({id,criterion,technical,receipt})=>{
    const terminal=technical==='passed'||technical==='failed';
    const valid=receipt?.route==='native_command_broker' && receipt.inputDigest && receipt.environmentRevision
      && receipt.runId && receipt.operationId && view.sourceRevision && view.taskSpecRevision && !view.recovery;
    const status=terminal && !valid ? 'partial' as const : technical;
    const reproduce=terminal && valid && receipt ? {
      projectId:view.projectId,taskId:view.taskId,taskRevision:view.taskRevision,
      taskSpecRevision:view.taskSpecRevision,sourceRevision:view.sourceRevision,
      runId:receipt.runId,operationId:receipt.operationId,inputDigest:receipt.inputDigest,
      environmentRevision:receipt.environmentRevision,
    } : null;
    return {id,criterion,status,reproduce};
  });
}
