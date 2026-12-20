import { describe, expect, it } from "vitest";
import type { Exercise } from "@/src/models/Exercise";
import { mapExerciseToTableRow } from "./exercise-table-row.mapper";

const exercise: Exercise = {
  id: "press",
  name: "Wyciskanie",
  nameEn: "Press",
  primaryMuscleId: "chest",
  secondaryMuscleIds: ["triceps", "shoulders"],
  equipmentIds: ["barbell", "bench"],
  tagIds: ["strength", "compound"],
};

const lookups = {
  muscleNameById: { chest: "Klatka", triceps: "Triceps", shoulders: "Barki" },
  muscleColorById: { chest: "#111111", triceps: "#222222", shoulders: "#333333" },
  equipmentNameById: { barbell: "Sztanga", bench: "Ławka" },
  tagNameById: { strength: "Siła", compound: "Wielostawowe" },
};

describe("mapExerciseToTableRow", () => {
  it("maps display values in their original order", () => {
    expect(mapExerciseToTableRow(exercise, lookups)).toEqual({
      id: "press",
      name: "Wyciskanie",
      primaryMuscle: { id: "chest", name: "Klatka", color: "#111111" },
      secondaryMuscles: [
        { id: "triceps", name: "Triceps", color: "#222222" },
        { id: "shoulders", name: "Barki", color: "#333333" },
      ],
      equipment: "Sztanga, Ławka",
      tags: "Siła, Wielostawowe",
    });
  });

  it("uses the existing fallbacks for missing names and colors", () => {
    expect(
      mapExerciseToTableRow(
        {
          ...exercise,
          primaryMuscleId: "missing-primary",
          secondaryMuscleIds: ["triceps", "missing-secondary"],
          equipmentIds: ["missing-equipment", "bench"],
          tagIds: ["strength", "missing-tag"],
        },
        { ...lookups, muscleColorById: { "missing-primary": "#abcdef" } },
      ),
    ).toEqual({
      id: "press",
      name: "Wyciskanie",
      primaryMuscle: {
        id: "missing-primary",
        name: "Unknown (missing-primary)",
        color: "#abcdef",
      },
      secondaryMuscles: [
        { id: "triceps", name: "Triceps", color: "#F2F4F7" },
        {
          id: "missing-secondary",
          name: "Unknown (missing-secondary)",
          color: "#F2F4F7",
        },
      ],
      equipment: "Unknown (missing-equipment), Ławka",
      tags: "Siła, Unknown (missing-tag)",
    });
  });

  it("keeps empty lists as an empty muscle list and dash labels", () => {
    const row = mapExerciseToTableRow(
      { ...exercise, secondaryMuscleIds: [], equipmentIds: [], tagIds: [] },
      lookups,
    );

    expect(row.secondaryMuscles).toEqual([]);
    expect(row.equipment).toBe("-");
    expect(row.tags).toBe("-");
  });

  it("preserves empty strings present in the lookup dictionaries", () => {
    const row = mapExerciseToTableRow(exercise, {
      muscleNameById: { chest: "" },
      muscleColorById: { chest: "" },
      equipmentNameById: { barbell: "", bench: "Ławka" },
      tagNameById: { strength: "", compound: "Wielostawowe" },
    });

    expect(row.primaryMuscle).toEqual({ id: "chest", name: "", color: "" });
    expect(row.equipment).toBe(", Ławka");
    expect(row.tags).toBe(", Wielostawowe");
  });
});
