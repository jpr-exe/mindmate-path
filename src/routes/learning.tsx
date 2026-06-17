import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { ParticleField } from "@/components/mindmate/ParticleField";
import { Button } from "@/components/ui/button";
import { learningModules } from "@/lib/mindmate-data";
import { Play, Clock, BookOpen, Headphones, Video, Sparkles, ChevronRight, CheckCircle2, Trophy } from "lucide-react";
import { toast } from "sonner";
import { useCompletedModules, useUnlockedBadges, BADGES, useCheckIns, useQuizAttempts } from "@/lib/mindmate-store";

export const Route = createFileRoute("/learning")({
  head: () => ({ meta: [{ title: "Micro Learning — MindMate Academy" }] }),
  component: Learning,
});

const iconFor = (t: string) => t.includes("Audio") ? Headphones : t.includes("Video") ? Video : t.includes("Animation") ? Sparkles : BookOpen;

function Learning() {
  const [activeId, setActiveId] = useState(learningModules[0].id);
  const [completed, setCompleted] = useCompletedModules();
  const [unlocked, setUnlocked] = useUnlockedBadges();
  const [checkins] = useCheckIns();
  const [quizzes] = useQuizAttempts();
  const videoRef = useRef<HTMLVideoElement>(null);
  const active = learningModules.find((m) => m.id === activeId)!;

  const markComplete = () => {
    if (completed.includes(active.id)) return;
    const nextCompleted = [...completed, active.id];
    setCompleted(nextCompleted);
    toast.success(`Module complete · +60 XP`, {
      description: `🏅 ${active.badge} — keep building your awareness.`,
    });
    // Check badge unlocks
    const stats = { checkins, completedModules: nextCompleted, quizzes };
    BADGES.forEach((b) => {
      if (!unlocked.includes(b.id) && b.check(stats) >= 1) {
        setUnlocked((u) => [...u, b.id]);
        setTimeout(
          () =>
            toast(`🏆 Badge unlocked: ${b.name}`, {
              description: b.desc,
              className: "border-amber-400/50",
            }),
          400,
        );
      }
    });
  };

  const selectModule = (id: number) => {
    setActiveId(id);
    setTimeout(() => videoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  return (
    <AppShell title="Micro Learning Modules" subtitle="Short multimedia lessons to help you understand academic burnout and coping strategies.">
      {/* Featured player */}
      <GlassCard className="relative mb-6 overflow-hidden">
        <ParticleField count={18} />
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="relative aspect-video overflow-hidden rounded-2xl shadow-[var(--shadow-glow)] ring-1 ring-border/50"
            >
              <video
                ref={videoRef}
                key={active.videoUrl}
                src={active.videoUrl}
                poster={active.poster}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full bg-black object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="relative">
            <div className="text-xs uppercase tracking-wider text-primary">Now Playing · {active.type}</div>
            <h3 className="mt-1 text-2xl font-bold">{active.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{active.summary}</p>

            <div className="mt-5 rounded-2xl border border-border/60 bg-secondary/40 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Key takeaways</div>
              <ul className="mt-2 space-y-1.5 text-sm">
                {active.takeaways.map((t) => (
                  <li key={t} className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" /> {t}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 rounded-full border border-border/60 bg-background px-3 py-1.5 text-xs">
                <Clock className="h-3.5 w-3.5" /> {active.duration}
              </span>
              <span className="rounded-full bg-secondary px-3 py-1.5 text-xs">🏅 {active.badge}</span>
              <Button
                size="sm"
                onClick={markComplete}
                disabled={completed.includes(active.id)}
                className="ml-auto rounded-full text-white shadow-[var(--shadow-glow)]"
                style={{ background: "var(--gradient-card)" }}
              >
                {completed.includes(active.id) ? (
                  <><CheckCircle2 className="mr-1.5 h-4 w-4" /> Completed</>
                ) : (
                  "Complete Module"
                )}
              </Button>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {learningModules.map((m, i) => {
          const Icon = iconFor(m.type);
          const isActive = m.id === activeId;
          const isDone = completed.includes(m.id);
          return (
            <GlassCard key={m.id} delay={i * 0.06} className={isActive ? "ring-2 ring-primary/60" : ""}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => selectModule(m.id)}
                className={`group relative mb-4 grid aspect-video w-full place-items-center overflow-hidden rounded-2xl bg-gradient-to-br ${m.color} transition`}
              >
                <img
                  src={m.poster}
                  alt={m.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition group-hover:opacity-100 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
                <div className="relative grid h-12 w-12 place-items-center rounded-full bg-white/95 shadow-xl transition group-hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5 text-foreground" />
                </div>
                <Icon className="absolute right-2 top-2 h-4 w-4 text-white/90" />
                {isDone && (
                  <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-emerald-500/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                    <CheckCircle2 className="h-3 w-3" /> Done
                  </span>
                )}
              </motion.button>
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <Clock className="h-3 w-3" /> {m.duration} · {m.type}
              </div>
              <h3 className="mt-1 text-base font-semibold">{m.title}</h3>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <div className="h-1.5 flex-1 rounded-full bg-muted">
                  <div className="h-full rounded-full" style={{ width: `${isDone ? 100 : m.progress}%`, background: "var(--gradient-card)" }} />
                </div>
                <span className="text-muted-foreground">{isDone ? 100 : m.progress}%</span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-medium">🏅 {m.badge}</span>
                <Button size="sm" variant="ghost" className="rounded-full" onClick={() => selectModule(m.id)}>
                  {isActive ? "Watching" : "Watch"} <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </GlassCard>
          );
        })}
      </div>
      <div className="mt-6 flex items-center gap-2 rounded-2xl border border-border/60 bg-secondary/30 p-4 text-xs text-muted-foreground">
        <Trophy className="h-4 w-4 text-amber-500" />
        Completing a module saves your progress locally and unlocks achievements automatically.
      </div>
    </AppShell>
  );
}