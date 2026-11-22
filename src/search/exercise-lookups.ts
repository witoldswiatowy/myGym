import { ReferenceDataRepository } from "@/src/repositories/reference-data.repository";

export interface ExerciseLookups {
  muscleNameById: Record<string, string>;
  muscleNameEnById: Record<string, string>;
  muscleGroupIndexById: Record<string, number>;
  muscleGroupIdByMuscleId: Record<string, string>;
  muscleColorById: Record<string, string>;
  equipmentNameById: Record<string, string>;
  tagNameById: Record<string, string>;
}

// Słowniki id -> nazwa/kolor budowane raz ze statycznych danych (MUSCLES, EQUIPMENT, TAGS...)
export function buildExerciseLookups(): ExerciseLookups {
  const { equipment, muscleGroups, muscles, tags } =
    ReferenceDataRepository.getAll();

  return {
    muscleNameById: Object.fromEntries(muscles.map((m) => [m.id, m.name])),
    muscleNameEnById: Object.fromEntries(muscles.map((m) => [m.id, m.nameEn])),
    muscleGroupIndexById: Object.fromEntries(
      muscleGroups.map((g, i) => [g.id, i]),
    ),
    muscleGroupIdByMuscleId: Object.fromEntries(
      muscles.map((m) => [m.id, m.muscleGroupId]),
    ),
    muscleColorById: Object.fromEntries(muscles.map((m) => [m.id, m.colorHex])),
    equipmentNameById: Object.fromEntries(equipment.map((e) => [e.id, e.name])),
    tagNameById: Object.fromEntries(tags.map((t) => [t.id, t.name])),
  };
}
