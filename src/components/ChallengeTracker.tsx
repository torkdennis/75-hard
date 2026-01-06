"use client";

import { useState } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { ChallengeData, DailyTasks, DayEntry, DEFAULT_TASKS } from "@/types";
import { DayTracker } from "./DayTracker";
import { ProgressOverview } from "./ProgressOverview";

const getInitialData = (): ChallengeData => ({
  startDate: new Date().toISOString().split("T")[0],
  currentDay: 1,
  days: {},
  isActive: false,
});

export function ChallengeTracker() {
  const [data, setData] = useLocalStorage<ChallengeData>("75hard-data", getInitialData());
  const [view, setView] = useState<"today" | "calendar">("today");

  const today = new Date().toISOString().split("T")[0];

  const calculateCurrentDay = (startDate: string): number => {
    const start = new Date(startDate);
    const now = new Date();
    const diffTime = now.getTime() - start.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return Math.min(Math.max(diffDays, 1), 75);
  };

  const startChallenge = () => {
    const newData: ChallengeData = {
      startDate: today,
      currentDay: 1,
      days: {},
      isActive: true,
    };
    setData(newData);
  };

  const resetChallenge = () => {
    if (window.confirm("Are you sure you want to reset? This will erase all progress!")) {
      setData(getInitialData());
    }
  };

  const updateDayTasks = (dateKey: string, tasks: DailyTasks) => {
    const allComplete = Object.values(tasks).every(Boolean);

    setData((prev) => ({
      ...prev,
      currentDay: calculateCurrentDay(prev.startDate),
      days: {
        ...prev.days,
        [dateKey]: {
          date: dateKey,
          tasks,
          completed: allComplete,
        },
      },
    }));
  };

  if (!data.isActive) {
    return (
      <div className="start-screen">
        <div className="start-content">
          <h1>75 Hard Challenge</h1>
          <p className="tagline">Mental Toughness Program</p>

          <div className="rules-card">
            <h2>The Rules</h2>
            <p>Complete ALL 6 tasks EVERY DAY for 75 days:</p>
            <ul>
              <li>Two 45-minute workouts (one must be outdoors)</li>
              <li>Drink 1 gallon of water</li>
              <li>Follow a diet - no alcohol, no cheat meals</li>
              <li>Read 10 pages of non-fiction</li>
              <li>Take a daily progress photo</li>
            </ul>
            <p className="warning">Miss a task? Start over from Day 1.</p>
          </div>

          <button onClick={startChallenge} className="start-button">
            Start Challenge
          </button>
        </div>
      </div>
    );
  }

  const currentDay = calculateCurrentDay(data.startDate);
  const todayEntry = data.days[today];

  return (
    <div className="tracker-container">
      <header className="tracker-header">
        <div className="header-content">
          <h1>75 Hard</h1>
          <div className="header-actions">
            <button
              onClick={() => setView(view === "today" ? "calendar" : "today")}
              className="view-toggle"
            >
              {view === "today" ? "View Calendar" : "View Today"}
            </button>
            <button onClick={resetChallenge} className="reset-button">
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="tracker-main">
        {view === "today" ? (
          <>
            <ProgressOverview data={{ ...data, currentDay }} />
            <DayTracker
              dayNumber={currentDay}
              entry={todayEntry}
              onUpdate={(tasks) => updateDayTasks(today, tasks)}
              isToday={true}
            />
          </>
        ) : (
          <>
            <ProgressOverview data={{ ...data, currentDay }} />
            <div className="past-days">
              <h2>All Days</h2>
              <div className="days-list">
                {Array.from({ length: currentDay }, (_, i) => {
                  const dayNum = i + 1;
                  const startDate = new Date(data.startDate);
                  const dayDate = new Date(startDate);
                  dayDate.setDate(startDate.getDate() + i);
                  const dateKey = dayDate.toISOString().split("T")[0];
                  const isToday = dateKey === today;

                  return (
                    <DayTracker
                      key={dayNum}
                      dayNumber={dayNum}
                      entry={data.days[dateKey]}
                      onUpdate={(tasks) => updateDayTasks(dateKey, tasks)}
                      isToday={isToday}
                    />
                  );
                }).reverse()}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
