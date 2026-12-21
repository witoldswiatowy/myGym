import type { WorkoutSet } from "./WorkoutSet";

export type WorkoutSetForm = Pick<
  WorkoutSet,
  "id" | "workoutExerciseId" | "index" | "type" | "done"
> & {
  weight: string;
  weightUnit: NonNullable<WorkoutSet["weightUnit"]>;
  reps: string;
};
