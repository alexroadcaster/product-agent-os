import type {M1TaskProfile} from './m1-task-profile.ts';

/** Trusted local experiment selection. Never deserialize this from an agent or browser request. */
export type TaskGoalTrial = Readonly<{
  projectId: string;
  route: 'app' | 'byok';
  field: 'productValue' | 'technicalValue';
}>;

export type TaskGoal = Readonly<{
  productValue?: string;
  technicalValue?: string;
}>;

export type GoalSource = Pick<M1TaskProfile, 'projectId' | TaskGoalTrial['field']>;
