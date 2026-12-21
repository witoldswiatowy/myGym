import { Exercise } from "@/src/models/Exercise";

export interface FilterOptions {
  query: string;
  muscleNameById: Record<string, string>;
  muscleNameEnById: Record<string, string>;
  aliases: Record<string, string[]>;
}

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function expandQuery(
  normalizedQuery: string,
  aliasesByTerm: Record<string, string[]>,
): string[] {
  if (!normalizedQuery) {
    return [];
  }

  const expanded = new Set<string>([normalizedQuery]);

  for (const [base, aliases] of Object.entries(aliasesByTerm)) {
    if (base.includes(normalizedQuery) || normalizedQuery.includes(base)) {
      expanded.add(base);
      for (const alias of aliases) {
        expanded.add(normalizeText(alias));
      }
    }
  }

  return [...expanded];
}

function buildSearchText(
  exercise: Exercise,
  muscleNameById: Record<string, string>,
  muscleNameEnById: Record<string, string>,
): string {
  const primaryMuscleName = muscleNameById[exercise.primaryMuscleId] ?? "";
  const primaryMuscleNameEn = muscleNameEnById[exercise.primaryMuscleId] ?? "";

  return normalizeText(
    [
      exercise.name,
      exercise.nameEn,
      ...(exercise.aliases ?? []),
      primaryMuscleName,
      primaryMuscleNameEn,
    ].join(" "),
  );
}

export function filterExercises(
  exercises: Exercise[],
  options: FilterOptions,
): Exercise[] {
  const normalizedQuery = normalizeText(options.query);

  if (!normalizedQuery) {
    return exercises;
  }

  const queryVariants = expandQuery(normalizedQuery, options.aliases);

  return exercises.filter((exercise) => {
    const searchableText = buildSearchText(
      exercise,
      options.muscleNameById,
      options.muscleNameEnById,
    );

    // Partial matches over expanded PL/EN query variants.
    return queryVariants.some((variant) => searchableText.includes(variant));
  });
}
