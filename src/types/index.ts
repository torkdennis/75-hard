export interface DailyTasks {
  workout1: boolean;
  workout2Outdoor: boolean;
  water: boolean;
  diet: boolean;
  reading: boolean;
  progressPhoto: boolean;
}

export interface DayEntry {
  date: string; // ISO date string
  tasks: DailyTasks;
  completed: boolean;
  notes?: string;
}

export interface ChallengeData {
  startDate: string;
  currentDay: number;
  days: Record<string, DayEntry>;
  isActive: boolean;
}

export const DEFAULT_TASKS: DailyTasks = {
  workout1: false,
  workout2Outdoor: false,
  water: false,
  diet: false,
  reading: false,
  progressPhoto: false,
};

export const TASK_LABELS: Record<keyof DailyTasks, string> = {
  workout1: "Workout #1 (45 min)",
  workout2Outdoor: "Workout #2 - Outdoor (45 min)",
  water: "Drink 1 Gallon of Water",
  diet: "Follow Diet (No alcohol, no cheat meals)",
  reading: "Read 10 Pages (Non-fiction)",
  progressPhoto: "Take Progress Photo",
};
