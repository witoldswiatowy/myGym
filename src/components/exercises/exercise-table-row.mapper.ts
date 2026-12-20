import type { Exercise } from "@/src/models/Exercise";
import type { ExerciseLookups } from "@/src/search/exercise-lookups";

type MuscleBadge = {
  id: string;
  name: string;
  color: string;
};

export type ExerciseTableRowModel = {
  id: string;
  name: string;
  primaryMuscle: MuscleBadge;
  secondaryMuscles: MuscleBadge[];
  equipment: string;
  tags: string;
};

type RowLookups = Pick<
  ExerciseLookups,
  "muscleNameById" | "muscleColorById" | "equipmentNameById" | "tagNameById"
>;

export function mapExerciseToTableRow(
  exercise: Exercise,
  lookups: RowLookups,
): ExerciseTableRowModel {
  function resolveName(id: string, dictionary: Record<string, string>) {
    return dictionary[id] ?? `Unknown (${id})`;
  }

  function resolveMany(ids: string[], dictionary: Record<string, string>) {
    return ids.length === 0
      ? "-"
      : ids.map((id) => resolveName(id, dictionary)).join(", ");
  }

  function mapMuscle(id: string): MuscleBadge {
    return {
      id,
      name: resolveName(id, lookups.muscleNameById),
      color: lookups.muscleColorById[id] ?? "#F2F4F7",
    };
  }

  return {
    id: exercise.id,
    name: exercise.name,
    primaryMuscle: mapMuscle(exercise.primaryMuscleId),
    secondaryMuscles: exercise.secondaryMuscleIds.map(mapMuscle),
    equipment: resolveMany(exercise.equipmentIds, lookups.equipmentNameById),
    tags: resolveMany(exercise.tagIds, lookups.tagNameById),
  };
}
