import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";

interface ProgressData {
  completedLessons: string[];
  activityDates: string[]; // ISO date strings (YYYY-MM-DD)
  lastStudied: string | null;
}

const today = () => new Date().toISOString().split("T")[0];

function computeStreak(dates: string[]): number {
  if (dates.length === 0) return 0;

  const uniqueSorted = [...new Set(dates)].sort().reverse();
  const todayStr = today();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  // Streak must include today or yesterday
  if (uniqueSorted[0] !== todayStr && uniqueSorted[0] !== yesterdayStr) {
    return 0;
  }

  let streak = 1;
  for (let i = 1; i < uniqueSorted.length; i++) {
    const current = new Date(uniqueSorted[i - 1]);
    const prev = new Date(uniqueSorted[i]);
    current.setDate(current.getDate() - 1);
    if (
      current.toISOString().split("T")[0] === prev.toISOString().split("T")[0]
    ) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function useProgress() {
  const [data, setData] = useLocalStorage<ProgressData>("studyProgress", {
    completedLessons: [],
    activityDates: [],
    lastStudied: null,
  });

  const completedLessons = useMemo(
    () => new Set(data.completedLessons),
    [data.completedLessons],
  );

  const streak = useMemo(
    () => computeStreak(data.activityDates),
    [data.activityDates],
  );

  const markComplete = (lessonId: string) => {
    const dateStr = today();
    setData((prev) => {
      const lessons = prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId];
      const dates = prev.activityDates.includes(dateStr)
        ? prev.activityDates
        : [...prev.activityDates, dateStr];
      return {
        completedLessons: lessons,
        activityDates: dates,
        lastStudied: dateStr,
      };
    });
  };

  const isComplete = (lessonId: string) => completedLessons.has(lessonId);

  return {
    completedLessons,
    markComplete,
    isComplete,
    streak,
    lastStudied: data.lastStudied,
    totalCompleted: data.completedLessons.length,
  };
}
