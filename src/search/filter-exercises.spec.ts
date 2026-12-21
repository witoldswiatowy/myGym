import { describe, expect, it } from "vitest";
import { Exercise } from "@/src/models/Exercise";
import { filterExercises } from "./filter-exercises";

const exercises: Exercise[] = [
  {
    id: "lateral-raise",
    name: "Unoszenie hantli bokiem",
    nameEn: "Lateral raise",
    primaryMuscleId: "deltoids",
    secondaryMuscleIds: [],
    equipmentIds: ["dumbbells"],
    tagIds: [],
  },
  {
    id: "squat",
    name: "Przysiad ze żeliwną sztangą",
    nameEn: "Barbell squat",
    primaryMuscleId: "quadriceps",
    secondaryMuscleIds: [],
    equipmentIds: ["barbell"],
    tagIds: [],
  },
];

const options = {
  muscleNameById: {
    deltoids: "Barki",
    quadriceps: "Czworogłowe",
  },
  muscleNameEnById: {
    deltoids: "Shoulders",
    quadriceps: "Quadriceps",
  },
  aliases: { shoulders: ["barki"] },
};

describe("filterExercises", () => {
  it("finds exercises by a Polish muscle name when searching in English", () => {
    const result = filterExercises(exercises, {
      ...options,
      muscleNameEnById: {},
      query: "shoulders",
    });

    expect(result.map((exercise) => exercise.id)).toEqual(["lateral-raise"]);
  });

  it("ignores Polish diacritics in the search query", () => {
    const result = filterExercises(exercises, {
      ...options,
      query: "zeliwna",
    });

    expect(result.map((exercise) => exercise.id)).toEqual(["squat"]);
  });

  it("uses aliases supplied through the filter options", () => {
    const result = filterExercises(exercises, {
      ...options,
      aliases: { shoulder_area: ["shoulders"] },
      query: "shoulder_area",
    });

    expect(result.map((exercise) => exercise.id)).toEqual(["lateral-raise"]);
  });
});
