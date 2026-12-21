import { describe, expect, it, vi } from "vitest";
import type { Exercise } from "@/src/models/Exercise";
import type { WorkoutDetails } from "@/src/models/workout-details";
import { createWorkoutDetailsService } from "./workout-details.service";

const details: WorkoutDetails = {
  day: null,
  exercises: [
    {
      id: "workout-exercise-1",
      trainingDayId: "day-1",
      exerciseId: "exercise-1",
      order: 0,
    },
    {
      id: "workout-exercise-2",
      trainingDayId: "day-1",
      exerciseId: "missing-exercise",
      order: 1,
    },
  ],
  setsByExerciseId: {},
};

const exercises: Exercise[] = [
  {
    id: "exercise-1",
    name: "Przysiad",
    nameEn: "Squat",
    primaryMuscleId: "quadriceps",
    secondaryMuscleIds: [],
    equipmentIds: [],
    tagIds: [],
  },
];

describe("createWorkoutDetailsService", () => {
  it("adds exercise names and falls back to the exercise id when missing", async () => {
    const getWorkoutDetails = vi.fn().mockResolvedValue(details);
    const getAll = vi.fn().mockResolvedValue(exercises);
    const service = createWorkoutDetailsService(
      { getWorkoutDetails },
      { getAll },
    );

    const result = await service.getWorkoutDetailsWithExerciseInfo("day-1");

    expect(result).toEqual({
      ...details,
      exercises: [
        { ...details.exercises[0], name: "Przysiad" },
        { ...details.exercises[1], name: "missing-exercise" },
      ],
    });
    expect(getWorkoutDetails).toHaveBeenCalledWith("day-1");
    expect(getAll).toHaveBeenCalledOnce();
    expect(details.exercises[0]).not.toHaveProperty("name");
  });
});
