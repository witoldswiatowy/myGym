import type { Exercise } from "@/src/models/Exercise";
import type {
  WorkoutDetails,
  WorkoutDetailsWithExerciseInfo,
} from "@/src/models/workout-details";

export type WorkoutDetailsSource = {
  getWorkoutDetails(trainingDayId: string): Promise<WorkoutDetails>;
};

export type ExercisesSource = {
  getAll(): Promise<Exercise[]>;
};

export function createWorkoutDetailsService(
  workoutDetailsSource: WorkoutDetailsSource,
  exercisesSource: ExercisesSource,
) {
  return {
    async getWorkoutDetailsWithExerciseInfo(
      trainingDayId: string,
    ): Promise<WorkoutDetailsWithExerciseInfo> {
      const [details, allExercises] = await Promise.all([
        workoutDetailsSource.getWorkoutDetails(trainingDayId),
        exercisesSource.getAll(),
      ]);

      const exerciseNameById = new Map(
        allExercises.map((exercise) => [exercise.id, exercise.name]),
      );

      return {
        ...details,
        exercises: details.exercises.map((workoutExercise) => ({
          ...workoutExercise,
          name:
            exerciseNameById.get(workoutExercise.exerciseId) ??
            workoutExercise.exerciseId,
        })),
      };
    },
  };
}
