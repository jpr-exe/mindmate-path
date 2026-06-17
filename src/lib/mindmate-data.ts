export const weeklyMood = [
  { day: "Mon", mood: 4, sleep: 7, energy: 7, pressure: 3 },
  { day: "Tue", mood: 3, sleep: 6, energy: 6, pressure: 5 },
  { day: "Wed", mood: 2, sleep: 5, energy: 4, pressure: 7 },
  { day: "Thu", mood: 2, sleep: 4.5, energy: 3, pressure: 9 },
  { day: "Fri", mood: 3, sleep: 6, energy: 5, pressure: 8 },
  { day: "Sat", mood: 4, sleep: 8, energy: 7, pressure: 4 },
  { day: "Sun", mood: 4, sleep: 7, energy: 8, pressure: 3 },
];

export const learningModules = [
export const learningModules = [
  {
    id: 1,
    title: "Understanding Academic Burnout",
    duration: "4 min",
    type: "2D Animation",
    progress: 80,
    badge: "Awareness Starter",
    color: "from-indigo-500 to-blue-500",
    youtubeId: "0BhCcfzy3uw",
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
    youtubeId: "VFW3Ld7JO0w",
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

export const quizQuestions = [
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
      "Good choice. Breaking tasks into smaller steps helps reduce mental overload and makes action more realistic.",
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
    feedback: "Rest is a real recovery tool, not a reward. Your brain needs it to focus and learn.",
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
    feedback: "Reaching out early is a strength. Talking to someone safe is a healthy first step.",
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