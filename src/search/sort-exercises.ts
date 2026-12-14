import { Exercise } from "@/src/models/Exercise";
import { ExerciseLookups } from "./exercise-lookups";

export type SortKey = "name" | "primaryMuscle" | "equipment" | "tags";
export type SortDir = "asc" | "desc";

function comparePrimaryMuscle(
  a: Exercise,
  b: Exercise,
  lookups: ExerciseLookups,
): number {
  const groupIdA = lookups.muscleGroupIdByMuscleId[a.primaryMuscleId] ?? "";
  const groupIdB = lookups.muscleGroupIdByMuscleId[b.primaryMuscleId] ?? "";

  const groupIndexA = lookups.muscleGroupIndexById[groupIdA] ?? 999;
  const groupIndexB = lookups.muscleGroupIndexById[groupIdB] ?? 999;

  if (groupIndexA !== groupIndexB) {
    return groupIndexA - groupIndexB;
  }

  const muscleNameA = lookups.muscleNameById[a.primaryMuscleId] ?? "";
  const muscleNameB = lookups.muscleNameById[b.primaryMuscleId] ?? "";
  return muscleNameA.localeCompare(muscleNameB, "pl");
}

const comparators: Record<
  SortKey,
  (a: Exercise, b: Exercise, lookups: ExerciseLookups) => number
> = {
  name: (a, b) => a.name.localeCompare(b.name, "pl"),
  primaryMuscle: comparePrimaryMuscle,
  equipment: (a, b, lookups) =>
    (lookups.equipmentNameById[a.equipmentIds[0]] ?? "").localeCompare(
      lookups.equipmentNameById[b.equipmentIds[0]] ?? "",
      "pl",
    ),
  tags: (a, b, lookups) =>
    (lookups.tagNameById[a.tagIds[0]] ?? "").localeCompare(
      lookups.tagNameById[b.tagIds[0]] ?? "",
      "pl",
    ),
};

export function sortExercises(
  exercises: Exercise[],
  sortKey: SortKey,
  sortDir: SortDir,
  lookups: ExerciseLookups,
): Exercise[] {
  const dirMultiplier = sortDir === "asc" ? 1 : -1;
  const compare = comparators[sortKey];

  return [...exercises].sort(
    (a, b) => compare(a, b, lookups) * dirMultiplier,
  );
}
