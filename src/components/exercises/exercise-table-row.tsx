import { Text, View } from "react-native";
import type { ExerciseTableRowModel } from "./exercise-table-row.mapper";
import { localStyles } from "./exercises.style";

type ExerciseTableRowProps = {
  row: ExerciseTableRowModel;
};

export default function ExerciseTableRow({ row }: ExerciseTableRowProps) {
  return (
    <View style={localStyles.row}>
      <Text style={[localStyles.cell, localStyles.colName]}>
        {row.name}
      </Text>
      <View
        style={[
          localStyles.cell,
          localStyles.colPrimary,
          localStyles.muscleCellWrap,
        ]}
      >
        <View
          style={[
            localStyles.muscleBadge,
            { backgroundColor: row.primaryMuscle.color },
          ]}
        >
          <Text style={localStyles.muscleBadgeText}>
            {row.primaryMuscle.name}
          </Text>
        </View>
      </View>
      <View
        style={[
          localStyles.cell,
          localStyles.colSecondary,
          localStyles.muscleCellWrap,
        ]}
      >
        {row.secondaryMuscles.length === 0 ? (
          <Text>-</Text>
        ) : (
          row.secondaryMuscles.map((muscle) => (
            <View
              key={muscle.id}
              style={[
                localStyles.muscleBadge,
                { backgroundColor: muscle.color },
              ]}
            >
              <Text style={localStyles.muscleBadgeText}>
                {muscle.name}
              </Text>
            </View>
          ))
        )}
      </View>
      <Text style={[localStyles.cell, localStyles.colEquipment]}>
        {row.equipment}
      </Text>
      <Text style={[localStyles.cell, localStyles.colTags]}>
        {row.tags}
      </Text>
    </View>
  );
}
