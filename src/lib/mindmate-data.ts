export const weeklyMood = [
  { day: "Mon", mood: 4, sleep: 7, energy: 7, pressure: 3 },
  { day: "Tue", mood: 3, sleep: 6, energy: 6, pressure: 5 },
  { day: "Wed", mood: 2, sleep: 5, energy: 4, pressure: 7 },
  { day: "Thu", mood: 2, sleep: 4.5, energy: 3, pressure: 9 },
  { day: "Fri", mood: 3, sleep: 6, energy: 5, pressure: 8 },
  { day: "Sat", mood: 4, sleep: 8, energy: 7, pressure: 4 },
  { day: "Sun", mood: 4, sleep: 7, energy: 8, pressure: 3 },
];

const VIDEO_BASE =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample";

export const learningModules = [
  {
    id: 1,
    title: "Understanding Academic Burnout",
    duration: "4 min",
    type: "2D Animation",
    progress: 80,
    badge: "Awareness Starter",
    color: "from-indigo-500 to-blue-500",
    videoUrl: `${VIDEO_BASE}/BigBuckBunny.mp4`,
    poster: "https://img.youtube.com/vi/eKR7-_vWM74/hqdefault.jpg",
    youtubeId: "eKR7-_vWM74",
    summary: "Recognize the early signals of academic burnout — persistent exhaustion, cynicism, and a shrinking sense of progress.",
    takeaways: ["Burnout is gradual, not sudden", "Rest is part of recovery, not weakness", "Small actions beat ideal plans"],
  },
  {
    id: 2,
    title: "Tired or Burned Out?",
    duration: "5 min",
    type: "Video Lesson",
    progress: 45,
    badge: "Reflection Builder",
    color: "from-cyan-500 to-teal-500",
    videoUrl: `${VIDEO_BASE}/ElephantsDream.mp4`,
    poster: "https://img.youtube.com/vi/RcGyVTAoXEU/hqdefault.jpg",
    youtubeId: "RcGyVTAoXEU",
    summary: "Learn how the body and mind respond to chronic study stress and how reframing helps you recover.",
    takeaways: ["Stress can be reframed as energy", "Connection buffers pressure", "Name what you feel before you fix it"],
  },
  {
    id: 3,
    title: "Managing Deadline Pressure",
    duration: "12 min",
    type: "Interactive Guide",
    progress: 20,
    badge: "Deadline Planner",
    color: "from-violet-500 to-fuchsia-500",
    videoUrl: `${VIDEO_BASE}/ForBiggerBlazes.mp4`,
    poster: "https://img.youtube.com/vi/iONDebHX9qk/hqdefault.jpg",
    youtubeId: "iONDebHX9qk",
    summary: "A simple time-management framework that prevents deadlines from piling up into a wall.",
    takeaways: ["Plan the week, not the day", "Protect deep-work blocks", "Buffer 20% for the unexpected"],
  },
  {
    id: 4,
    title: "Breaking Big Tasks into Small Steps",
    duration: "10 min",
    type: "Visual Simulation",
    progress: 60,
    badge: "Task Splitter",
    color: "from-amber-500 to-orange-500",
    videoUrl: `${VIDEO_BASE}/ForBiggerEscapes.mp4`,
    poster: "https://img.youtube.com/vi/1l4w7uHdNaQ/hqdefault.jpg",
    youtubeId: "1l4w7uHdNaQ",
    summary: "The Pomodoro method shows how 25-minute sprints unlock momentum when overwhelm freezes you.",
    takeaways: ["Start with the smallest first step", "Use a visible timer", "Celebrate completed cycles"],
  },
  {
    id: 5,
    title: "Two-Minute Breathing Reset",
    duration: "5 min",
    type: "Audio Guide",
    progress: 100,
    badge: "Calm Beginner",
    color: "from-emerald-500 to-cyan-500",
    videoUrl: `${VIDEO_BASE}/ForBiggerJoyrides.mp4`,
    poster: "https://img.youtube.com/vi/inpok4MKVLM/hqdefault.jpg",
    youtubeId: "inpok4MKVLM",
    summary: "A guided micro-meditation that grounds your nervous system before, during, or after study sessions.",
    takeaways: ["Long exhale calms the body", "Box-breathing sharpens focus", "2 minutes is enough to reset"],
  },
  {
    id: 6,
    title: "When to Seek Help",
    duration: "10 min",
    type: "Safety Guide",
    progress: 30,
    badge: "Support Seeker",
    color: "from-rose-500 to-pink-500",
    videoUrl: `${VIDEO_BASE}/Sintel.mp4`,
    poster: "https://img.youtube.com/vi/qzR62JJCMBQ/hqdefault.jpg",
    youtubeId: "qzR62JJCMBQ",
    summary: "Andy Puddicombe on the power of taking 10 mindful minutes — and recognizing when to reach out for more support.",
    takeaways: ["Awareness comes before action", "Talk to a trusted person early", "Professional help is a strength, not a last resort"],
  },
];

export const badges = [
  { name: "First Check-In", desc: "Completed your first check-in", unlocked: true, progress: 100 },
  { name: "3-Day Reflection Streak", desc: "Reflected three days in a row", unlocked: true, progress: 100 },
  { name: "Calm Breathing Beginner", desc: "Completed a breathing module", unlocked: true, progress: 100 },
  { name: "Deadline Planner", desc: "Used the deadline coping guide", unlocked: true, progress: 100 },
  { name: "Task Splitter", desc: "Broke a big task into steps", unlocked: true, progress: 100 },
  { name: "Learning Explorer", desc: "Explored 4 modules", unlocked: false, progress: 67 },
  { name: "Support Awareness", desc: "Read the help referral guide", unlocked: true, progress: 100 },
  { name: "Mood Tracker Starter", desc: "Tracked mood for a week", unlocked: false, progress: 50 },
  { name: "Self-Awareness Level 1", desc: "Reached awareness milestone", unlocked: true, progress: 100 },
  { name: "Academic Balance Builder", desc: "Balanced study + rest", unlocked: false, progress: 35 },
];

export type Difficulty = "Easy" | "Medium" | "Hard";
export interface QuizQuestion {
  scenario: string;
  options: string[];
  correct: number;
  feedback: string;
  difficulty: Difficulty;
  topic: string;
  xp: number;
}

export const quizQuestions: QuizQuestion[] = [
  {
    scenario:
      "You have three assignments, one exam, and an organization meeting in the same week. You start sleeping late and avoiding all tasks. What is the healthiest first step?",
    options: [
      "Force yourself to stay awake every night",
      "Break tasks into smaller steps, prioritize deadlines, and ask for help if needed",
      "Ignore everything until you feel ready",
      "Compare yourself with friends who seem more productive",
    ],
    correct: 1,
    feedback:
      "Breaking tasks into smaller steps reduces mental overload. Pair it with a quick priority list so urgency doesn't decide for you.",
    difficulty: "Easy",
    topic: "Overwhelm",
    xp: 50,
  },
  {
    scenario: "You feel guilty every time you rest, even when you are exhausted. What should you do?",
    options: [
      "Skip rest completely",
      "Treat rest as part of academic recovery",
      "Punish yourself with more tasks",
      "Stop talking to everyone",
    ],
    correct: 1,
    feedback: "Rest is a recovery tool, not a reward. Your brain consolidates learning during downtime.",
    difficulty: "Easy",
    topic: "Self-care",
    xp: 50,
  },
  {
    scenario:
      "You feel emotionally overwhelmed for several days and it affects your sleep and daily routine. What is a safe next step?",
    options: [
      "Keep it secret no matter what",
      "Reach out to a trusted person or professional support",
      "Wait until it becomes worse",
      "Pretend everything is fine",
    ],
    correct: 1,
    feedback: "Reaching out early is a strength. Talking to someone safe is a healthy first step toward support.",
    difficulty: "Medium",
    topic: "Help-seeking",
    xp: 80,
  },
  {
    scenario:
      "You open your laptop, see 6 tabs of unfinished work, and freeze. Your chest tightens. What's a healthy 90-second move?",
    options: [
      "Close everything and scroll your phone",
      "Slow your exhale, close all but one tab, and write the smallest next step",
      "Force yourself to power through all tabs at once",
      "Tell yourself you're lazy and try harder",
    ],
    correct: 1,
    feedback: "A longer exhale calms the nervous system; one tab + one tiny step rebuilds momentum without overwhelming you.",
    difficulty: "Medium",
    topic: "Focus",
    xp: 80,
  },
  {
    scenario:
      "You got a lower grade than expected. Your mind says 'I am not smart enough.' What is the most balanced response?",
    options: [
      "Accept the thought as a fact",
      "Name it as a feeling, then look for what's actually within your control next",
      "Quit the course",
      "Avoid checking grades forever",
    ],
    correct: 1,
    feedback: "Feelings aren't facts. Naming a thought separates identity from outcome and opens room for action.",
    difficulty: "Hard",
    topic: "Self-talk",
    xp: 120,
  },
  {
    scenario:
      "It's 1 AM, you've been studying for 6 hours, and your focus is gone. Tomorrow's exam is at 9 AM. What's the wisest call?",
    options: [
      "Pull an all-nighter to cover everything",
      "Sleep 6+ hours and review key concepts in the morning",
      "Drink three energy drinks and continue",
      "Memorize everything in panic mode",
    ],
    correct: 1,
    feedback: "Sleep consolidates memory. A rested brain recalls more than an exhausted one cramming until dawn.",
    difficulty: "Hard",
    topic: "Recovery",
    xp: 120,
  },
];

export const navItems = [
  { to: "/dashboard", label: "Overview", icon: "LayoutDashboard" },
  { to: "/check-in", label: "Daily Check-In", icon: "ClipboardCheck" },
  { to: "/companion", label: "AI Companion", icon: "MessageCircleHeart" },
  { to: "/learning", label: "Micro Learning", icon: "BookOpen" },
  { to: "/quiz", label: "Scenario Quiz", icon: "Sparkles" },
  { to: "/tracker", label: "Mood Tracker", icon: "LineChart" },
  { to: "/achievements", label: "Achievements", icon: "Trophy" },
  { to: "/help", label: "Help Referral", icon: "LifeBuoy" },
  { to: "/about", label: "Academic Context", icon: "GraduationCap" },
] as const;

import type { MindyVariant } from "@/components/mindmate/Mindy";

/** Route → Mindy sprite mapping for headers and sidebar nav. */
export const routeMascot: Record<string, MindyVariant> = {
  "/": "wave",
  "/dashboard": "default",
  "/check-in": "think",
  "/companion": "wave",
  "/learning": "focus",
  "/quiz": "think",
  "/tracker": "meditate",
  "/achievements": "cheer",
  "/help": "meditate",
  "/about": "focus",
};

/** Per-module mascot mood, used inside cards/headers. */
export const moduleMascot: Record<number, MindyVariant> = {
  1: "think",
  2: "default",
  3: "focus",
  4: "cheer",
  5: "meditate",
  6: "wave",
};