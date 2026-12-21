import {
  SAMPLE_TRAINING_DAYS,
  SAMPLE_WORKOUT_EXERCISES,
  SAMPLE_WORKOUT_SETS,
} from "../data/training-days.data";
import { TrainingDay } from "@/src/models/TrainingDay";
import { WorkoutExercise } from "@/src/models/WorkoutExercise";
import { WorkoutSet } from "@/src/models/WorkoutSet";
import type { WorkoutDetails } from "@/src/models/workout-details";
import { asyncStorageKeyValueStore } from "../storage/async-storage-key-value-store";
import type {
  KeyValueStore,
  RepositoryLogger,
} from "../storage/key-value-store";

const STORAGE_KEYS = {
  trainingDays: "training-days.v1",
  workoutExercises: "workout-exercises.v1",
  workoutSets: "workout-sets.v1",
} as const;

export function createWorkoutRepository(
  storage: KeyValueStore,
  logger: RepositoryLogger,
) {
  async function getOrSeed<T>(key: string, seed: T): Promise<T> {
    try {
      const stored = await storage.getItem(key);
      if (stored) {
        return JSON.parse(stored) as T;
      }
      await storage.setItem(key, JSON.stringify(seed));
      return seed;
    } catch (error) {
      logger.error(`Error reading key ${key}:`, error);
      return seed;
    }
  }

  return {
    async getTrainingDays(): Promise<TrainingDay[]> {
      return getOrSeed(STORAGE_KEYS.trainingDays, SAMPLE_TRAINING_DAYS);
    },

    async getTrainingDayById(id: string): Promise<TrainingDay | null> {
      const days = await this.getTrainingDays();
      return days.find((d) => d.id === id) ?? null;
    },

    async getExercisesForTrainingDay(
      trainingDayId: string,
    ): Promise<WorkoutExercise[]> {
      const exercises = await getOrSeed(
        STORAGE_KEYS.workoutExercises,
        SAMPLE_WORKOUT_EXERCISES,
      );
      return exercises
        .filter((e) => e.trainingDayId === trainingDayId)
        .sort((a, b) => a.order - b.order);
    },

    async getSetsForWorkoutExercise(
      workoutExerciseId: string,
    ): Promise<WorkoutSet[]> {
      const sets = await getOrSeed(
        STORAGE_KEYS.workoutSets,
        SAMPLE_WORKOUT_SETS,
      );
      return sets
        .filter((set) => set.workoutExerciseId === workoutExerciseId)
        .sort((a, b) => a.index - b.index);
    },

    async updateSet(updatedSet: WorkoutSet): Promise<void> {
      const sets = await getOrSeed(STORAGE_KEYS.workoutSets, SAMPLE_WORKOUT_SETS);
      const updated = sets.map((s) =>
        s.id === updatedSet.id ? updatedSet : s,
      );
      await storage.setItem(STORAGE_KEYS.workoutSets, JSON.stringify(updated));
      //opcjonalnie można usprawnić i zamienić na aktualizację tylko tego jednego seta, ale to wymagałoby bardziej złożonej logiki i nie jest konieczne w tym przypadku, póki co trzymamy wszystko prosto.
    },

    async updateSets(updatedSets: WorkoutSet[]): Promise<void> {
      const sets = await getOrSeed(
        STORAGE_KEYS.workoutSets,
        SAMPLE_WORKOUT_SETS,
      );

      const byId = new Map(sets.map((s) => [s.id, s]));
      for (const updated of updatedSets) {
        byId.set(updated.id, updated); // zamień istniejący LUB dodaj nowy
      }

      await storage.setItem(
        STORAGE_KEYS.workoutSets,
        JSON.stringify([...byId.values()]),
      );
    },

    async getWorkoutDetails(
      trainingDayId: string,
    ): Promise<WorkoutDetails> {
      const [day, exercises, sets] = await Promise.all([
        this.getTrainingDayById(trainingDayId),
        this.getExercisesForTrainingDay(trainingDayId),
        getOrSeed(STORAGE_KEYS.workoutSets, SAMPLE_WORKOUT_SETS),
      ]);

      const exerciseIds = new Set(exercises.map((e) => e.id));
      const setsByExerciseId = sets
        .filter((s) => exerciseIds.has(s.workoutExerciseId))
        .sort((a, b) => a.index - b.index)
        .reduce<Record<string, WorkoutSet[]>>((acc, set) => {
          if (!acc[set.workoutExerciseId]) {
            acc[set.workoutExerciseId] = [];
          }
          acc[set.workoutExerciseId].push(set);
          return acc;
        }, {});

      return {
        day,
        exercises,
        setsByExerciseId,
      };
    },

    async resetToSeed(): Promise<void> {
      try {
        await storage.multiSet([
          [STORAGE_KEYS.trainingDays, JSON.stringify(SAMPLE_TRAINING_DAYS)],
          [
            STORAGE_KEYS.workoutExercises,
            JSON.stringify(SAMPLE_WORKOUT_EXERCISES),
          ],
          [STORAGE_KEYS.workoutSets, JSON.stringify(SAMPLE_WORKOUT_SETS)],
        ]);
      } catch (error) {
        logger.error("Error resetting workouts:", error);
        throw error;
      }
    },
  };
}

export const WorkoutRepository = createWorkoutRepository(
  asyncStorageKeyValueStore,
  console,
);
