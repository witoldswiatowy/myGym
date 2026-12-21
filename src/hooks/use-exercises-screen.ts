import { mapExerciseToTableRow } from "@/src/components/exercises/exercise-table-row.mapper";
import { EXERCISE_SEARCH_ALIASES } from "@/src/data/exercise-search-aliases.data";
import { Exercise } from "@/src/models/Exercise";
import { createExerciseFromFormValues } from "@/src/models/exercise.factory";
import type { ExerciseFormValues } from "@/src/models/ExerciseFormValues";
import {
  buildExerciseLookups,
  ExerciseLookups,
} from "@/src/search/exercise-lookups";
import { filterExercises } from "@/src/search/filter-exercises";
import { SortDir, sortExercises, SortKey } from "@/src/search/sort-exercises";
import { useEffect, useMemo, useState } from "react";
import { useDebouncedValue } from "./use-debounced-value";

export type ExercisesScreenRepository = {
  getAll(): Promise<Exercise[]>;
  add(exercise: Exercise): Promise<void>;
  resetToSeed(): Promise<void>;
};

export function useExercisesScreen(repository: ExercisesScreenRepository) {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebouncedValue(searchQuery, 200);

  const lookups: ExerciseLookups = useMemo(() => buildExerciseLookups(), []);

  useEffect(() => {
    repository.getAll().then(setExercises);
  }, [repository]);

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const filteredExercises = useMemo(
    () =>
      filterExercises(exercises, {
        query: debouncedSearchQuery,
        muscleNameById: lookups.muscleNameById,
        muscleNameEnById: lookups.muscleNameEnById,
        aliases: EXERCISE_SEARCH_ALIASES,
      }),
    [exercises, debouncedSearchQuery, lookups],
  );

  const sortedExercises = useMemo(
    () => sortExercises(filteredExercises, sortKey, sortDir, lookups),
    [filteredExercises, sortKey, sortDir, lookups],
  );

  const rows = useMemo(
    () =>
      sortedExercises.map((exercise) => mapExerciseToTableRow(exercise, lookups)),
    [sortedExercises, lookups],
  );

  async function handleSaveExercise(values: ExerciseFormValues) {
    const newExercise = createExerciseFromFormValues(values);

    await repository.add(newExercise);
    setExercises((prev) => [...prev, newExercise]);
    setIsAddModalVisible(false);
  }

  async function handleResetToSeed() {
    await repository.resetToSeed();
    const fresh = await repository.getAll();
    setExercises(fresh);
  }

  return {
    rows,
    sortKey,
    sortDir,
    searchQuery,
    setSearchQuery,
    isAddModalVisible,
    setIsAddModalVisible,
    handleSort,
    handleSaveExercise,
    handleResetToSeed,
  };
}
