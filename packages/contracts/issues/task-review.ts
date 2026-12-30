import type {DecisionView} from '../decisions/decision.ts';
import {checkPlan,type ReviewPlan} from '../workflows/plan-review.ts';
import {claimTable} from '../artifacts/claim-table.ts';
import type {MethodologyEvidenceView} from '../methodology-workspace.ts';

export type ReviewInput = {
  projectId:string; taskId:string; taskRevision:number;
  request:string; criteria:string[]; documents:string[]; interpretation:string|null;
  ambiguity:string|null; irreversible:boolean; recommendation:string;
  tradeoff:{assumption:string;question:string}|null;
  plan:ReviewPlan|null;
  evidence?:MethodologyEvidenceView;
};
type Phase='logic'|'meaning'|'strategy'|'synthesis';
export type ReviewMode='plain'|'assumption'|'question'|'full'|'adaptive'|{omit:Phase};

type OwnerResponse={id:string;record:DecisionView};
type ReviewDraft={
  recommendation:string|null;ownerRequired:boolean;revisionRequest?:string;
  boundary?:{request:string;requirements:string[];references:string[];hypothesis:string|null;unresolved:string|null};
  assumption?:string;question?:string;strategy?:ReviewPlan;claims?:ReturnType<typeof claimTable>;
};

function revisionRequest(input:ReviewInput,{id,record}:OwnerResponse):string {
  if (!id || id!==record.id || input.projectId!==record.projectId || input.taskId!==record.taskId ||
      input.taskRevision!==record.scope.taskRevision || record.state!=='resolved' || record.runtime ||
      record.source!=='local_owner' ||
      record.delivery!=='not_applicable') throw new Error('decision_scope');
  if (record.kind==='product' && record.response==='return') return 'returned';
  if (record.kind==='clarification' && record.response==='answer' && record.answer?.trim()) return record.answer;
  throw new Error('decision_response');
}

function claimsFor(input:ReviewInput):ReturnType<typeof claimTable> {
  const view=input.evidence;
  if (!view) return input.criteria.map((criterion,i)=>({id:`AC-${i+1}`,criterion,status:'missing',reproduce:null}));
  if (view.projectId!==input.projectId || view.taskId!==input.taskId || view.taskRevision!==input.taskRevision ||
      input.criteria.length!==view.criteria.length ||
      input.criteria.some((text,i)=>view.criteria[i].criterion!==text || view.criteria[i].id!==`AC-${i+1}`))
    throw new Error('evidence_scope');
  return claimTable(view);
}

/** Pure experiment projection. The caller supplies typed facts and hypotheses separately.
 * Neither a document nor a suggestion can add saved requirements or give runtime authority.
 */
export function reviewTask(input:ReviewInput, mode:ReviewMode, response?:OwnerResponse):ReviewDraft {
  const ownerRequired=input.irreversible || Boolean(input.ambiguity?.trim());
  if (response) return {ownerRequired:true,recommendation:null,revisionRequest:revisionRequest(input,response)};
  const draft:ReviewDraft={recommendation:input.recommendation,ownerRequired};
  const adaptive:Record<Phase,boolean>={
    logic:ownerRequired || !!input.tradeoff || !!input.interpretation?.trim(),
    meaning:!!input.tradeoff,
    strategy:!!input.plan,
    synthesis:ownerRequired || !!input.evidence,
  };
  const include=(phase:Phase)=>mode==='full'||(typeof mode==='object' && mode.omit!==phase)
    || (mode==='adaptive' && adaptive[phase]);
  if (include('logic')) draft.boundary={
    request:input.request,requirements:[...input.criteria],references:[...input.documents],
    hypothesis:input.interpretation,unresolved:input.ambiguity,
  };
  if (input.tradeoff && (include('meaning') || mode==='assumption' || mode==='question')) {
    draft.assumption=input.tradeoff.assumption;
    if (mode!=='assumption') draft.question=input.tradeoff.question;
  }
  if (input.plan && include('strategy')) draft.strategy=checkPlan(input.plan);
  if (include('synthesis')) draft.claims=claimsFor(input);
  return draft;
}
