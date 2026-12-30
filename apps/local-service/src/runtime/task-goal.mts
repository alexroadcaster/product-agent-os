import type {GoalSource, TaskGoal, TaskGoalTrial} from '../../../../packages/contracts/tasks/task-goal.ts';

export const TASK_CONTEXT_BYTES = 64 * 1024;

/** Enrich the saved data only. Missing, filtered or oversized additions keep the original context. */
export function withTaskGoal<T extends object>(
  context: T, profile: GoalSource, projectId: string, route: TaskGoalTrial['route'],
  trial: TaskGoalTrial | undefined, redact: (text: string) => string,
): T & TaskGoal {
  if (!trial || trial.route !== route || trial.projectId !== projectId || profile.projectId !== projectId) return context;
  const {field} = trial;
  if (field !== 'productValue' && field !== 'technicalValue') return context;
  const value = profile[field];
  if (!value.trim() || Buffer.byteLength(value) > TASK_CONTEXT_BYTES || redact(value) !== value) return context;
  const candidate = {...context, [field]: value};
  if (Buffer.byteLength(JSON.stringify(candidate)) > TASK_CONTEXT_BYTES) return context;
  return candidate;
}
