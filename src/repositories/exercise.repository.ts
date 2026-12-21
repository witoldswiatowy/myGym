import { EXERCISES } from "../data/exercises.data";
import { Exercise } from "@/src/models/Exercise";
import { asyncStorageKeyValueStore } from "../storage/async-storage-key-value-store";
import type {
  KeyValueStore,
  RepositoryLogger,
} from "../storage/key-value-store";

const STORAGE_KEY = "exercises.v1";

export function createExerciseRepository(
  storage: KeyValueStore,
  logger: RepositoryLogger,
) {
  return {
    async getAll(): Promise<Exercise[]> {
      try {
        const stored = await storage.getItem(STORAGE_KEY);
        if (stored) {
          return JSON.parse(stored);
        }
        await storage.setItem(STORAGE_KEY, JSON.stringify(EXERCISES));
        return EXERCISES;
      } catch (error) {
        logger.error("Error reading exercises from AsyncStorage:", error);
        return EXERCISES;
      }
    },

    async add(exercise: Exercise): Promise<void> {
      try {
        const currentExercises = await this.getAll();
        const updatedExercises = [...currentExercises, exercise];
        await storage.setItem(STORAGE_KEY, JSON.stringify(updatedExercises));
        logger.log("Exercise added to AsyncStorage:", exercise);
      } catch (error) {
        logger.error("Error adding exercise to AsyncStorage:", error);
        //return Promise.reject(error) to to samo co throw error; ale bardziej idiomatyczne dla async functions
        throw error;
      }
    },

    async resetToSeed(): Promise<void> {
      try {
        await storage.removeItem(STORAGE_KEY);
        await storage.setItem(STORAGE_KEY, JSON.stringify(EXERCISES));
      } catch (error) {
        logger.error("Error resetting exercises:", error);
        throw error;
      }
    },
  };
}

export const ExerciseRepository = createExerciseRepository(
  asyncStorageKeyValueStore,
  console,
);
