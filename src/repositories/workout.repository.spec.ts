import { describe, expect, it, vi } from "vitest";
import { SAMPLE_TRAINING_DAYS } from "../data/training-days.data";
import type { KeyValueStore, RepositoryLogger } from "../storage/key-value-store";
import type { WorkoutSet } from "@/src/models/WorkoutSet";
import { createWorkoutRepository } from "./workout.repository";

function createMemoryStorage(): {
  storage: KeyValueStore;
  values: Map<string, string>;
} {
  const values = new Map<string, string>();

  return {
    values,
    storage: {
      async getItem(key) {
        return values.get(key) ?? null;
      },
      async setItem(key, value) {
        values.set(key, value);
      },
      async removeItem(key) {
        values.delete(key);
      },
      async multiSet(keyValuePairs) {
        for (const [key, value] of keyValuePairs) {
          values.set(key, value);
        }
      },
    },
  };
}

function createLogger(): RepositoryLogger {
  return { error: vi.fn(), log: vi.fn() };
}

describe("createWorkoutRepository", () => {
  it("seeds and returns training days when storage is empty", async () => {
    const { storage, values } = createMemoryStorage();
    const repository = createWorkoutRepository(storage, createLogger());

    await expect(repository.getTrainingDays()).resolves.toEqual(
      SAMPLE_TRAINING_DAYS,
    );
    expect(values.get("training-days.v1")).toBe(
      JSON.stringify(SAMPLE_TRAINING_DAYS),
    );
  });

  it("logs storage read errors and returns the seed as before", async () => {
    const error = new Error("storage unavailable");
    const storage: KeyValueStore = {
      async getItem() {
        throw error;
      },
      async setItem() {},
      async removeItem() {},
      async multiSet() {},
    };
    const logger = createLogger();
    const repository = createWorkoutRepository(storage, logger);

    await expect(repository.getTrainingDays()).resolves.toEqual(
      SAMPLE_TRAINING_DAYS,
    );
    expect(logger.error).toHaveBeenCalledWith("Error reading key training-days.v1:", error);
  });

  it("filters sets by workout exercise and returns them in index order", async () => {
    const { storage, values } = createMemoryStorage();
    const sets: WorkoutSet[] = [
      {
        id: "later",
        workoutExerciseId: "exercise-1",
        index: 2,
        type: "working",
        done: false,
      },
      {
        id: "other",
        workoutExerciseId: "exercise-2",
        index: 0,
        type: "working",
        done: false,
      },
      {
        id: "first",
        workoutExerciseId: "exercise-1",
        index: 0,
        type: "warmup",
        done: false,
      },
      {
        id: "middle",
        workoutExerciseId: "exercise-1",
        index: 1,
        type: "working",
        done: false,
      },
    ];
    values.set("workout-sets.v1", JSON.stringify(sets));
    const repository = createWorkoutRepository(storage, createLogger());

    await expect(
      repository.getSetsForWorkoutExercise("exercise-1"),
    ).resolves.toEqual([sets[2], sets[3], sets[0]]);
  });
});
