export const SET_TYPE_OPTIONS = [
  "warmup",
  "working",
  "drop",
  "failure",
] as const;

export type SetType = (typeof SET_TYPE_OPTIONS)[number];

export const SET_TYPE_LABELS: Record<SetType, string> = {
  warmup: "WarmUp",
  working: "Normal",
  drop: "Drop",
  failure: "Upadek",
};
