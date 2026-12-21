import { describe, expect, it } from "vitest";
import type { WorkoutSet } from "@/src/models/WorkoutSet";
import {
  createEmptyWorkoutSetForm,
  mapWorkoutSetFormToModel,
  mapWorkoutSetToForm,
} from "./workout-set-form.mapper";

const set: WorkoutSet = {
  id: "set-1",
  workoutExerciseId: "exercise-1",
  index: 0,
  type: "working",
  done: false,
};

describe("workout set form mapper", () => {
  it("maps zero values and the default weight unit from the model", () => {
    expect(
      mapWorkoutSetToForm({ ...set, weight: 0, reps: 0, weightUnit: undefined }),
    ).toEqual({
      id: "set-1",
      workoutExerciseId: "exercise-1",
      index: 0,
      type: "working",
      weight: "0",
      weightUnit: "kg",
      reps: "0",
      done: false,
    });
  });

  it("creates an empty working set with the existing default values", () => {
    expect(createEmptyWorkoutSetForm("exercise-1", 2)).toEqual({
      id: "new-exercise-1-2",
      workoutExerciseId: "exercise-1",
      index: 2,
      type: "working",
      weightUnit: "kg",
      weight: "",
      reps: "",
      done: false,
    });
  });

  it("maps empty inputs to absent numeric model values", () => {
    const form = createEmptyWorkoutSetForm("exercise-1", 0);

    expect(mapWorkoutSetFormToModel(form)).toEqual({
      id: "new-exercise-1-0",
      workoutExerciseId: "exercise-1",
      index: 0,
      type: "working",
      weight: undefined,
      weightUnit: "kg",
      reps: undefined,
      done: false,
    });
  });

  it("preserves zero numeric values when mapping form values back to the model", () => {
    expect(
      mapWorkoutSetFormToModel({
        ...createEmptyWorkoutSetForm("exercise-1", 0),
        weight: "0",
        reps: "0",
      }),
    ).toEqual({
      ...set,
      id: "new-exercise-1-0",
      weight: 0,
      weightUnit: "kg",
      reps: 0,
    });
  });

  it("preserves pounds and the existing decimal parsing behavior", () => {
    expect(
      mapWorkoutSetFormToModel({
        ...createEmptyWorkoutSetForm("exercise-1", 1),
        weight: "12.5",
        weightUnit: "lb",
        reps: "8.9",
      }),
    ).toEqual({
      ...set,
      id: "new-exercise-1-1",
      index: 1,
      weight: 12.5,
      weightUnit: "lb",
      reps: 8,
    });
  });
});
