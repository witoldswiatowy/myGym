import { TrainingDay } from "@/src/models/TrainingDay";
import { WorkoutExercise } from "@/src/models/WorkoutExercise";
import {
  createEmptyWorkoutSetForm,
  mapWorkoutSetFormToModel,
  mapWorkoutSetToForm,
} from "./workout-set-form.mapper";
import type { WorkoutSetForm } from "@/src/models/workout-set-form";
import { useEffect, useState } from "react";
import { WorkoutSet } from "../models/WorkoutSet";
import { useDebouncedValue } from "./use-debounced-value";

type WorkoutExerciseWithName = WorkoutExercise & { name: string };

export type WorkoutScreenRepository = {
  getWorkoutDetailsWithExerciseInfo(trainingDayId: string): Promise<{
    day: TrainingDay | null;
    exercises: WorkoutExerciseWithName[];
    setsByExerciseId: Record<string, WorkoutSet[]>;
  }>;
  updateSets(sets: WorkoutSet[]): Promise<void>;
};

export function useWorkoutScreen(
  trainingDayId: string | undefined,
  repository: WorkoutScreenRepository,
) {
  const [day, setDay] = useState<TrainingDay | null>(null);
  const [exercises, setExercises] = useState<WorkoutExerciseWithName[]>([]);
  const [setsByExerciseId, setSetsByExerciseId] = useState<
    Record<string, WorkoutSetForm[]>
  >({});
  const [typeSelectTarget, setTypeSelectTarget] = useState<{
    exerciseId: string;
    setId: string;
  } | null>(null);
  const [weightUnitSelectTarget, setWeightUnitSelectTarget] = useState<{
    exerciseId: string;
    setId: string;
  } | null>(null);

  const debouncedSetsByExerciseId = useDebouncedValue(setsByExerciseId, 500); //by nie wywoływać aktualizacji przy każdym szybkim tapnięciu, tylko po chwili "uspokajania się" zmian

  function updateSetField(
    exerciseId: string,
    setId: string,
    patch: Partial<WorkoutSetForm>,
  ) {
    setSetsByExerciseId((prev) => {
      const currentSets = prev[exerciseId] ?? [];
      return {
        ...prev,
        [exerciseId]: currentSets.map((s) =>
          s.id === setId ? { ...s, ...patch } : s,
        ),
      };
    });
  }

  function selectSetType(nextType: WorkoutSetForm["type"]) {
    if (!typeSelectTarget) return;
    updateSetField(typeSelectTarget.exerciseId, typeSelectTarget.setId, {
      type: nextType,
    });
    setTypeSelectTarget(null); // zamyka modal po wyborze opcji,
    // bo visible zależy od typeSelectTarget,
    // więc ustawienie go na null ukryje modal
  }

  function selectWeightUnit(nextUnit: WorkoutSetForm["weightUnit"]) {
    if (!weightUnitSelectTarget) return;
    updateSetField(
      weightUnitSelectTarget.exerciseId,
      weightUnitSelectTarget.setId,
      { weightUnit: nextUnit },
    );
    setWeightUnitSelectTarget(null);
  }

  useEffect(() => {
    if (!trainingDayId) return;

    repository.getWorkoutDetailsWithExerciseInfo(trainingDayId).then(
      (details) => {
        setDay(details.day);
        setExercises(details.exercises);
        setSetsByExerciseId(
          Object.fromEntries(
            details.exercises.map((exercise) => {
              const rawSets = details.setsByExerciseId[exercise.id] ?? [];
              const mappedSets = rawSets.length
                ? rawSets.map(mapWorkoutSetToForm)
                : [0, 1, 2].map((index) =>
                    createEmptyWorkoutSetForm(exercise.id, index),
                  );
              return [exercise.id, mappedSets];
            }),
          ),
        );
      },
    );
  }, [trainingDayId, repository]);

  useEffect(() => {
    if (!trainingDayId) return; // ← nie zapisuj jeśli brak ID

    // Zapis przy debounce
    // Spłaszcz wszystkie sety ze wszystkich ćwiczeń do jednej tablicy
    const allSets = Object.values(debouncedSetsByExerciseId)
      .flat()
      .map(mapWorkoutSetFormToModel);

    if (allSets.length === 0) return;

    // Jeden zapis dla wszystkich setów — brak race condition
    repository.updateSets(allSets).catch((error) =>
      console.error("Error saving sets:", error),
    );
  }, [debouncedSetsByExerciseId, trainingDayId, repository]); // ← zależy od debounced stanu

  return {
    day,
    exercises,
    setsByExerciseId,
    typeSelectTarget,
    setTypeSelectTarget,
    weightUnitSelectTarget,
    setWeightUnitSelectTarget,
    updateSetField,
    selectSetType,
    selectWeightUnit,
  };
}
