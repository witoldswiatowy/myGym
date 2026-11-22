import { localStyles } from "@/src/components/exercises/exercises.style";
import type { ExerciseFormValues } from "@/src/models/ExerciseFormValues";
import { ReferenceDataRepository } from "@/src/repositories/reference-data.repository";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import ExerciseForm from "./exercise-form";

interface AddExerciseModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (values: ExerciseFormValues) => void | Promise<void>;
}

export default function AddExerciseModal({
  visible,
  onClose,
  onSave,
}: AddExerciseModalProps) {
  const { equipment, muscles, tags } = ReferenceDataRepository.getAll();

  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={localStyles.modalBackdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={localStyles.modalSheet}>
          <View style={localStyles.modalHeader}>
            <Text style={localStyles.modalTitle}>Add Exercise</Text>
            <Pressable onPress={onClose}>
              <Text style={localStyles.modalCloseText}>Close</Text>
            </Pressable>
          </View>

          <ExerciseForm
            muscles={muscles}
            equipment={equipment}
            tags={tags}
            onCancel={onClose}
            onSave={onSave}
          />
        </View>
      </View>
    </Modal>
  );
}
