import { TrainingDay } from "@/src/models/TrainingDay";
import { useEffect, useState } from "react";

export type HistoryScreenRepository = {
  getTrainingDays(): Promise<TrainingDay[]>;
};

export function useHistoryScreen(repository: HistoryScreenRepository) {
  const [trainingDays, setTrainingDays] = useState<TrainingDay[]>([]);

  useEffect(() => {
    repository.getTrainingDays().then(setTrainingDays);
  }, [repository]);

  return { trainingDays };
}
