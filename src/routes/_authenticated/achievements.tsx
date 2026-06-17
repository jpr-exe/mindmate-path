import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { Trophy, Flame, Zap, BookOpen, Target, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { BADGES, useCheckIns, useCompletedModules, useQuizAttempts, useUnlockedBadges, totalXp } from "@/lib/mindmate-store";
import { learningModules } from "@/lib/mindmate-data";

export const Route = createFileRoute("/_authenticated/achievements")({
  head: () => ({ meta: [{ title: "Achievements — MindMate Academy" }] }),
  component: Achievements,
});

function Achievements() {
  const [checkins] = useCheckIns();
  const [completedModules] = useCompletedModules();
  const [quizzes] = useQuizAttempts();
  const [unlocked] = useUnlockedBadges();
  const stats = { checkins, completedModules, quizzes };
  const xp = totalXp(stats);
  const level = Math.floor(xp / 500) + 1;
  const progressToNext = (xp % 500) / 500;
  const accuracy = quizzes.length
    ? Math.round(
        (quizzes.reduce((a, q) => a + q.correct, 0) / quizzes.reduce((a, q) => a + q.total, 0)) * 100,
      )
    : 0;
  const uniqueDays = new Set(checkins.map((c) => c.date.slice(0, 10))).size;

  return (
    <AppShell title="Achievements" subtitle="Celebrate small steps of self-awareness and healthier academic habits.">
      <GlassCard className="mb-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <Stat icon={Trophy} label="Level" value={`Self-Awareness L${level}`} tint="from-violet-500 to-fuchsia-500" />
          <Stat icon={Zap} label="XP" value={`${xp} / ${level * 500}`} tint="from-amber-500 to-orange-500" />
          <Stat icon={Flame} label="Check-in days" value={`${uniqueDays}`} tint="from-rose-500 to-pink-500" />
          <Stat icon={BookOpen} label="Modules" value={`${completedModules.length} / ${learningModules.length}`} tint="from-cyan-500 to-blue-500" />
          <Stat icon={Target} label="Quiz accuracy" value={`${accuracy}%`} tint="from-emerald-500 to-cyan-500" />
        </div>
        <div className="mt-4 rounded-2xl bg-secondary/50 p-4 text-sm">
          <span className="font-semibold">XP toward Level {level + 1}</span>
          <div className="mt-2 h-2.5 rounded-full bg-muted"><motion.div initial={{ width: 0 }} animate={{ width: `${progressToNext * 100}%` }} transition={{ duration: 1 }} className="h-full rounded-full" style={{ background: "var(--gradient-card)" }} /></div>
        </div>
      </GlassCard>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {BADGES.map((b, i) => {
          const prog = Math.round(b.check(stats) * 100);
          const isUnlocked = prog >= 100 || unlocked.includes(b.id);
          return (
            <motion.div key={b.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}
              whileHover={{ y: -4 }}
              className="group glass rounded-3xl p-5 text-center">
              <div className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl ${isUnlocked ? "text-white shadow-[var(--shadow-glow)] animate-pulse-glow" : "bg-muted text-muted-foreground"}`} style={isUnlocked ? { background: "var(--gradient-card)" } : undefined}>
                {isUnlocked ? <Trophy className="h-7 w-7" /> : <Lock className="h-7 w-7" />}
              </div>
              <div className="mt-3 text-sm font-semibold">{b.name}</div>
              <div className="mt-1 text-[11px] text-muted-foreground">{b.desc}</div>
              <div className="mt-3 h-1.5 rounded-full bg-muted"><div className="h-full rounded-full transition-all" style={{ width: `${prog}%`, background: "var(--gradient-card)" }} /></div>
              <div className="mt-1 text-[10px] text-muted-foreground">{prog}%</div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 rounded-3xl p-6 text-center text-sm" style={{ background: "var(--gradient-soft)" }}>
        Progress is not about perfection. Small check-ins still matter.
      </div>
    </AppShell>
  );
}

function Stat({ icon: Icon, label, value, tint }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className={`grid h-12 w-12 place-items-center rounded-2xl text-white shadow bg-gradient-to-br ${tint}`}><Icon className="h-6 w-6" /></div>
      <div><div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div><div className="text-sm font-bold">{value}</div></div>
    </div>
  );
}