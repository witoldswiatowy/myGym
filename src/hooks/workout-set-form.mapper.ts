import type { WorkoutSet } from "@/src/models/WorkoutSet";
import type { SetType } from "@/src/models/set-type";

export type WorkoutSetForm = {
  id: string;
  workoutExerciseId: string;
  index: number;
  type: SetType;
  weight: string;
  weightUnit: "kg" | "lb";
  reps: string;
  done: boolean;
};

export function mapWorkoutSetToForm(set: WorkoutSet): WorkoutSetForm {
  return {
    id: set.id,
    workoutExerciseId: set.workoutExerciseId,
    index: set.index,
    type: set.type,
    weight: set.weight != null ? set.weight.toString() : "",
    weightUnit: set.weightUnit ?? "kg",
    reps: set.reps != null ? set.reps.toString() : "",
    done: set.done,
  };
}

export function createEmptyWorkoutSetForm(
  workoutExerciseId: string,
  index: number,
): WorkoutSetForm {
  return {
    id: `new-${workoutExerciseId}-${index}`,
    workoutExerciseId,
    index,
    type: "working",
    weightUnit: "kg",
    weight: "",
    reps: "",
    done: false,
  };
}

export function mapWorkoutSetFormToModel(
  formSet: WorkoutSetForm,
): WorkoutSet {
  return {
    id: formSet.id,
    workoutExerciseId: formSet.workoutExerciseId,
    index: formSet.index,
    type: formSet.type,
    weight: formSet.weight ? parseFloat(formSet.weight) : undefined,
    weightUnit: formSet.weightUnit,
    reps: formSet.reps ? parseInt(formSet.reps) : undefined,
    done: formSet.done,
  };
}
