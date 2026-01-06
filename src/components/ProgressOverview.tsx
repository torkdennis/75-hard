"use client";

import { ChallengeData } from "@/types";

interface ProgressOverviewProps {
  data: ChallengeData;
}

export function ProgressOverview({ data }: ProgressOverviewProps) {
  const completedDays = Object.values(data.days).filter((d) => d.completed).length;
  const progressPercent = (completedDays / 75) * 100;

  // Calculate current streak
  let streak = 0;
  const sortedDates = Object.keys(data.days).sort();
  for (let i = sortedDates.length - 1; i >= 0; i--) {
    if (data.days[sortedDates[i]].completed) {
      streak++;
    } else {
      break;
    }
  }

  return (
    <div className="progress-overview">
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-value">{data.currentDay}</span>
          <span className="stat-label">Current Day</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{completedDays}</span>
          <span className="stat-label">Days Completed</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{streak}</span>
          <span className="stat-label">Day Streak</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{75 - completedDays}</span>
          <span className="stat-label">Days Remaining</span>
        </div>
      </div>

      <div className="overall-progress">
        <div className="progress-header">
          <span>Overall Progress</span>
          <span>{progressPercent.toFixed(1)}%</span>
        </div>
        <div className="progress-bar large">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      <div className="calendar-grid">
        {Array.from({ length: 75 }, (_, i) => {
          const dayNum = i + 1;
          const startDate = new Date(data.startDate);
          const dayDate = new Date(startDate);
          dayDate.setDate(startDate.getDate() + i);
          const dateKey = dayDate.toISOString().split("T")[0];
          const dayEntry = data.days[dateKey];
          const isCompleted = dayEntry?.completed;
          const isCurrent = dayNum === data.currentDay;
          const isFuture = dayNum > data.currentDay;

          return (
            <div
              key={dayNum}
              className={`calendar-day ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""} ${isFuture ? "future" : ""}`}
              title={`Day ${dayNum}`}
            >
              {dayNum}
            </div>
          );
        })}
      </div>
    </div>
  );
}
