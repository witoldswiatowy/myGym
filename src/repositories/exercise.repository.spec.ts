import { describe, expect, it, vi } from "vitest";
import { EXERCISES } from "../data/exercises.data";
import type { KeyValueStore, RepositoryLogger } from "../storage/key-value-store";
import { createExerciseRepository } from "./exercise.repository";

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

describe("createExerciseRepository", () => {
  it("seeds and returns the existing exercise data when storage is empty", async () => {
    const { storage, values } = createMemoryStorage();
    const repository = createExerciseRepository(storage, createLogger());

    await expect(repository.getAll()).resolves.toEqual(EXERCISES);
    expect(values.get("exercises.v1")).toBe(JSON.stringify(EXERCISES));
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
    const repository = createExerciseRepository(storage, logger);

    await expect(repository.getAll()).resolves.toEqual(EXERCISES);
    expect(logger.error).toHaveBeenCalledWith(
      "Error reading exercises from AsyncStorage:",
      error,
    );
  });
});
