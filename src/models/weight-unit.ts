export const SET_WEIGHT_UNIT_OPTIONS = ["kg", "lb"] as const;

export type WeightUnit = (typeof SET_WEIGHT_UNIT_OPTIONS)[number];
