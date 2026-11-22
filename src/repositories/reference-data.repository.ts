import { EQUIPMENT } from "@/src/data/equipment.data";
import { MUSCLE_GROUPS } from "@/src/data/muscle-groups.data";
import { MUSCLES } from "@/src/data/muscles.data";
import { TAGS } from "@/src/data/tags.data";

export const ReferenceDataRepository = {
  getAll() {
    return {
      equipment: EQUIPMENT,
      muscleGroups: MUSCLE_GROUPS,
      muscles: MUSCLES,
      tags: TAGS,
    };
  },
};
