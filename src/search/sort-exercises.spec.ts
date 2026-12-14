import { describe, expect, it } from "vitest";
import { Exercise } from "@/src/models/Exercise";
import { ExerciseLookups } from "./exercise-lookups";
import { sortExercises, SortDir, SortKey } from "./sort-exercises";

const lookups: ExerciseLookups = {
  muscleNameById: {
    calf: "Łydka",
    jaw: "Żuchwa",
    back: "Barki",
    unknownGroup: "Achilles",
  },
  muscleNameEnById: {},
  muscleGroupIndexById: { first: 0, second: 1 },
  muscleGroupIdByMuscleId: {
    calf: "first",
    jaw: "first",
    back: "second",
    unknownGroup: "missing",
  },
  muscleColorById: {},
  equipmentNameById: { l: "Ławka", z: "Żuraw" },
  tagNameById: { l: "Łagodny", z: "Żwawy" },
};

function exercise(id: string, values: Partial<Exercise> = {}): Exercise {
  return {
    id,
    name: id,
    nameEn: id,
    primaryMuscleId: "",
    secondaryMuscleIds: [],
    equipmentIds: [],
    tagIds: [],
    ...values,
  };
}

describe("sortExercises", () => {
  it.each([
    ["asc", ["a", "l", "z"]],
    ["desc", ["z", "l", "a"]],
  ] satisfies [SortDir, string[]][])(
    "sorts Polish names in %s order without changing the input",
    (direction, expected) => {
      const exercises = [
        exercise("z", { name: "Żaba" }),
        exercise("l", { name: "Ławka" }),
        exercise("a", { name: "Ala" }),
      ];

      const result = sortExercises(exercises, "name", direction, lookups);

      expect(result.map((item) => item.id)).toEqual(expected);
      expect(exercises.map((item) => item.id)).toEqual(["z", "l", "a"]);
      expect(result).not.toBe(exercises);
    },
  );

  it.each([
    ["asc", ["calf", "jaw", "back", "missing", "unknownGroup"]],
    ["desc", ["unknownGroup", "missing", "back", "jaw", "calf"]],
  ] satisfies [SortDir, string[]][])(
    "sorts muscles by group, then Polish name, including missing data (%s)",
    (direction, expected) => {
      const exercises = [
        exercise("unknownGroup", { primaryMuscleId: "unknownGroup" }),
        exercise("jaw", { primaryMuscleId: "jaw" }),
        exercise("back", { primaryMuscleId: "back" }),
        exercise("missing", { primaryMuscleId: "missing" }),
        exercise("calf", { primaryMuscleId: "calf" }),
      ];

      expect(
        sortExercises(exercises, "primaryMuscle", direction, lookups).map(
          (item) => item.id,
        ),
      ).toEqual(expected);
    },
  );

  it.each([
    ["equipment", "asc", ["unknown", "empty", "l", "z"]],
    ["equipment", "desc", ["z", "l", "unknown", "empty"]],
    ["tags", "asc", ["unknown", "empty", "l", "z"]],
    ["tags", "desc", ["z", "l", "unknown", "empty"]],
  ] satisfies [SortKey, SortDir, string[]][])(
    "sorts %s by its first value in %s order, with missing values empty",
    (key, direction, expected) => {
      const exercises = [
        exercise("z", { equipmentIds: ["z", "l"], tagIds: ["z", "l"] }),
        exercise("unknown", {
          equipmentIds: ["missing", "l"],
          tagIds: ["missing", "l"],
        }),
        exercise("empty"),
        exercise("l", { equipmentIds: ["l", "z"], tagIds: ["l", "z"] }),
      ];

      expect(
        sortExercises(exercises, key, direction, lookups).map((item) => item.id),
      ).toEqual(expected);
    },
  );
});
