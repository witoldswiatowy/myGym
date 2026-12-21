import type { TrainingDay } from "./TrainingDay";
import type { WorkoutExercise } from "./WorkoutExercise";
import type { WorkoutSet } from "./WorkoutSet";

export type WorkoutDetails = {
  day: TrainingDay | null;
  exercises: WorkoutExercise[];
  setsByExerciseId: Record<string, WorkoutSet[]>;
};

export type WorkoutExerciseWithName = WorkoutExercise & { name: string };

export type WorkoutDetailsWithExerciseInfo = Omit<
  WorkoutDetails,
  "exercises"
> & {
  exercises: WorkoutExerciseWithName[];
};
