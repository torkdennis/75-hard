"use client";

import { DailyTasks, DayEntry, TASK_LABELS, DEFAULT_TASKS } from "@/types";
import { TaskCheckbox } from "./TaskCheckbox";

interface DayTrackerProps {
  dayNumber: number;
  entry: DayEntry | undefined;
  onUpdate: (tasks: DailyTasks) => void;
  isToday: boolean;
}

export function DayTracker({ dayNumber, entry, onUpdate, isToday }: DayTrackerProps) {
  const tasks = entry?.tasks || DEFAULT_TASKS;
  const allComplete = Object.values(tasks).every(Boolean);

  const handleTaskChange = (taskKey: keyof DailyTasks, checked: boolean) => {
    onUpdate({
      ...tasks,
      [taskKey]: checked,
    });
  };

  return (
    <div className={`day-tracker ${allComplete ? "day-complete" : ""} ${isToday ? "today" : ""}`}>
      <div className="day-header">
        <h2>Day {dayNumber}</h2>
        {isToday && <span className="today-badge">Today</span>}
        {allComplete && <span className="complete-badge">Complete!</span>}
      </div>

      <div className="tasks-grid">
        {(Object.keys(TASK_LABELS) as Array<keyof DailyTasks>).map((taskKey) => (
          <TaskCheckbox
            key={taskKey}
            label={TASK_LABELS[taskKey]}
            checked={tasks[taskKey]}
            onChange={(checked) => handleTaskChange(taskKey, checked)}
          />
        ))}
      </div>

      <div className="day-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(Object.values(tasks).filter(Boolean).length / 6) * 100}%` }}
          />
        </div>
        <span className="progress-text">
          {Object.values(tasks).filter(Boolean).length} / 6 tasks
        </span>
      </div>
    </div>
  );
}
