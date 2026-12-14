import { Modal, Pressable, Text, View } from "react-native";
import {
  SET_TYPE_LABELS,
  SET_TYPE_OPTIONS,
  type SetType,
} from "@/src/models/set-type";
import { localStyles } from "./workout.style";

type WorkoutSetTypeModalProps = {
  isVisible: boolean;
  onClose: () => void;
  onSelect: (nextType: SetType) => void;
};

export default function WorkoutSetTypeModal({
  isVisible,
  onClose,
  onSelect,
}: WorkoutSetTypeModalProps) {
  // WorkoutScreen ustawia typeSelectTarget po kliknięciu przycisku w WorkoutSetRow
  // i przekazuje tutaj isVisible={typeSelectTarget !== null}. Zmiana stanu
  // powoduje ponowne renderowanie ekranu: true pokazuje modal, false go ukrywa.
  // onClose zamyka modal po tapnięciu tła lub systemowym powrocie, a onSelect
  // przekazuje wybrany typ do ekranu, który aktualizuje właściwą serię i zamyka modal.
  return (
    <Modal
      transparent
      animationType="none" //
      visible={isVisible}
      onRequestClose={onClose}
    >
      <Pressable
        style={localStyles.typeModalBackdrop}
        onPress={onClose}
      >
        <View style={localStyles.typeModalCard}>
          {SET_TYPE_OPTIONS.map((typeOption) => (
            <Pressable
              key={typeOption}
              onPress={() => onSelect(typeOption)}
              style={localStyles.typeOptionRow}
            >
              <Text style={localStyles.typeOptionText}>
                {SET_TYPE_LABELS[typeOption]} ({typeOption})
              </Text>
            </Pressable>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}
