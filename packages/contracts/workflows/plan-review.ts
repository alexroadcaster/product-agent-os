/** A proposal for discussion only. It has no executable commands or grant fields. */
export type ReviewPlan = {
  steps: {id:string;action:string}[];
  alternative:string;
  revisit:string;
};
export type StepChange = {id:string;before:string;after:string};

export function checkPlan(plan:ReviewPlan):ReviewPlan {
  const ids = new Set(plan.steps.map(step=>step.id.trim()));
  if (!plan.steps.length || ids.has('') || ids.size !== plan.steps.length ||
      plan.steps.some(step=>!step.action.trim() || step.id!==step.id.trim()) ||
      !plan.alternative.trim() || !plan.revisit.trim()) throw new Error('invalid_plan');
  return {alternative:plan.alternative,revisit:plan.revisit,steps:plan.steps.map(({id,action})=>({id,action}))};
}

/** Review one change against the latest plan, preserving unrelated concurrent edits. */
export function reviseStep(current:ReviewPlan, change:StepChange) {
  const plan = checkPlan(current);
  const step = plan.steps.find(item=>item.id===change.id);
  if (!step || step.action!==change.before) throw new Error('stale_step');
  if (!change.after.trim() || change.after===change.before) throw new Error('invalid_plan');
  step.action=change.after;
  return {plan,change:{id:step.id,before:change.before,after:step.action}};
}
