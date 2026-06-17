import { useEffect, useState, useCallback } from "react";

export interface CheckIn {
  id: string;
  date: string; // ISO
  mood: string;
  moodScore: number; // 1-5
  sleep: number;
  energy: number;
  pressure: number;
  load: string;
  focus: string[];
  feelings: string[];
  reflection?: string;
  stressScore: number; // 0-100
}

export interface QuizAttempt {
  id: string;
  date: string;
  difficulty: "All" | "Easy" | "Medium" | "Hard";
  correct: number;
  total: number;
  xp: number;
  details: { scenario: string; pickedLabel: string; correctLabel: string; ok: boolean; topic: string }[];
}

const KEYS = {
  checkins: "mm.checkins.v1",
  modules: "mm.modules.v1",
  quizzes: "mm.quizzes.v1",
  unlocked: "mm.unlockedBadges.v1",
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, val: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(val));
  window.dispatchEvent(new CustomEvent("mm:storage", { detail: { key } }));
}

export function useStored<T>(key: string, fallback: T) {
  const [val, setVal] = useState<T>(() => read(key, fallback));
  useEffect(() => {
    const h = (e: Event) => {
      const d = (e as CustomEvent).detail;
      if (!d || d.key === key) setVal(read(key, fallback));
    };
    window.addEventListener("mm:storage", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("mm:storage", h);
      window.removeEventListener("storage", h);
    };
  }, [key]);
  const update = useCallback(
    (v: T | ((p: T) => T)) => {
      setVal((prev) => {
        const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
        write(key, next);
        return next;
      });
    },
    [key],
  );
  return [val, update] as const;
}

export const useCheckIns = () => useStored<CheckIn[]>(KEYS.checkins, []);
export const useCompletedModules = () => useStored<number[]>(KEYS.modules, []);
export const useQuizAttempts = () => useStored<QuizAttempt[]>(KEYS.quizzes, []);
export const useUnlockedBadges = () =>
  useStored<string[]>(KEYS.unlocked, []);

export function computeStressScore(c: Omit<CheckIn, "id" | "date" | "stressScore">) {
  const moodPenalty = (5 - c.moodScore) * 8; // 0..32
  const sleepPenalty = Math.max(0, 8 - c.sleep) * 4; // 0..32
  const energyPenalty = (10 - c.energy) * 2; // 0..18
  const pressurePenalty = c.pressure * 2.5; // 0..25
  const focusPenalty = c.focus.length * 2;
  const loadPenalty = { Light: 0, Normal: 5, Heavy: 10, "Too much": 15 }[c.load] ?? 5;
  const score = Math.min(
    100,
    Math.round(moodPenalty + sleepPenalty + energyPenalty + pressurePenalty + focusPenalty + loadPenalty),
  );
  return score;
}

export function bandFromScore(s: number) {
  if (s < 35) return { label: "Low", tone: "emerald" } as const;
  if (s < 60) return { label: "Moderate", tone: "amber" } as const;
  if (s < 80) return { label: "Elevated", tone: "orange" } as const;
  return { label: "High", tone: "rose" } as const;
}

export interface BadgeDef {
  id: string;
  name: string;
  desc: string;
  check: (s: AppStats) => number; // 0..1 progress
}

export interface AppStats {
  checkins: CheckIn[];
  completedModules: number[];
  quizzes: QuizAttempt[];
}

export const BADGES: BadgeDef[] = [
  {
    id: "first-checkin",
    name: "First Check-In",
    desc: "Complete your first daily check-in",
    check: (s) => Math.min(1, s.checkins.length / 1),
  },
  {
    id: "3-day-streak",
    name: "3-Day Reflection",
    desc: "Reflect three different days",
    check: (s) => Math.min(1, uniqueDays(s.checkins) / 3),
  },
  {
    id: "7-day-tracker",
    name: "Week of Awareness",
    desc: "Track mood for 7 days",
    check: (s) => Math.min(1, uniqueDays(s.checkins) / 7),
  },
  {
    id: "calm-breathing",
    name: "Calm Breathing",
    desc: "Complete the breathing module",
    check: (s) => (s.completedModules.includes(5) ? 1 : 0),
  },
  {
    id: "task-splitter",
    name: "Task Splitter",
    desc: "Complete the task-breakdown module",
    check: (s) => (s.completedModules.includes(4) ? 1 : 0),
  },
  {
    id: "learning-explorer",
    name: "Learning Explorer",
    desc: "Finish 4 learning modules",
    check: (s) => Math.min(1, s.completedModules.length / 4),
  },
  {
    id: "quiz-novice",
    name: "Decision Practice",
    desc: "Complete your first scenario quiz",
    check: (s) => Math.min(1, s.quizzes.length / 1),
  },
  {
    id: "quiz-sharp",
    name: "Sharp Thinker",
    desc: "Score 100% on a quiz",
    check: (s) =>
      s.quizzes.some((q) => q.correct === q.total && q.total > 0) ? 1 : 0,
  },
  {
    id: "support-seeker",
    name: "Support Seeker",
    desc: "Read the help referral guide",
    check: (s) => (s.completedModules.includes(6) ? 1 : 0),
  },
  {
    id: "balance-builder",
    name: "Balance Builder",
    desc: "Average stress under 60 across 5 check-ins",
    check: (s) => {
      if (s.checkins.length < 5) return s.checkins.length / 5;
      const avg = s.checkins.slice(-5).reduce((a, c) => a + c.stressScore, 0) / 5;
      return avg < 60 ? 1 : Math.max(0, 1 - (avg - 60) / 40);
    },
  },
];

function uniqueDays(cs: CheckIn[]) {
  return new Set(cs.map((c) => c.date.slice(0, 10))).size;
}

export function totalXp(s: AppStats) {
  const quizXp = s.quizzes.reduce((a, q) => a + q.xp, 0);
  const moduleXp = s.completedModules.length * 60;
  const checkinXp = s.checkins.length * 20;
  return quizXp + moduleXp + checkinXp;
}