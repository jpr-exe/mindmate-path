import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { RingProgress } from "@/components/mindmate/RingProgress";
import { Mindy } from "@/components/mindmate/Mindy";
import { weeklyMood } from "@/lib/mindmate-data";
import { Button } from "@/components/ui/button";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Battery, BookOpen, Clock, Trophy, Zap, Moon, NotebookPen, MessageCircleHeart, ArrowRight } from "lucide-react";
import { useCheckIns, useCompletedModules, useQuizAttempts, bandFromScore, totalXp } from "@/lib/mindmate-store";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — MindMate Academy" }] }),
  component: Dashboard,
});

function Dashboard() {
  const [checkins] = useCheckIns();
  const [completedModules] = useCompletedModules();
  const [quizzes] = useQuizAttempts();

  const recent = checkins.slice(-7);
  const hasData = recent.length > 0;
  const trend = hasData
    ? recent.map((c, i) => ({
        day: new Date(c.date).toLocaleDateString(undefined, { weekday: "short" }) || `D${i+1}`,
        mood: c.moodScore,
        sleep: c.sleep,
        energy: c.energy,
        pressure: c.pressure,
      }))
    : weeklyMood;

  const avgStress = hasData
    ? Math.round(recent.reduce((a, c) => a + c.stressScore, 0) / recent.length)
    : 62;
  const band = bandFromScore(avgStress);
  const avgMood = trend.reduce((a, d) => a + d.mood, 0) / trend.length;
  const avgSleep = trend.reduce((a, d) => a + d.sleep, 0) / trend.length;
  const avgEnergy = trend.reduce((a, d) => a + d.energy, 0) / trend.length;
  const avgPressure = trend.reduce((a, d) => a + d.pressure, 0) / trend.length;
  const xp = totalXp({ checkins, completedModules, quizzes });
  const level = Math.floor(xp / 500) + 1;

  return (
    <AppShell title="Hi, Student. How are you feeling academically today?" subtitle="Take a short check-in to understand your academic pressure and emotional energy.">
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Burnout score */}
        <GlassCard className="lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <div className="text-sm font-medium text-muted-foreground">Burnout Signal Score</div>
            <div className="mt-3"><RingProgress value={avgStress} size={160} stroke={14} label="of 100" sub={band.label} /></div>
            <p className="mt-4 text-sm text-muted-foreground">
              {hasData ? `Based on your last ${recent.length} check-in${recent.length>1?"s":""}.` : "Take a check-in to see your real signal."}
            </p>
            <Button asChild size="sm" className="mt-3 rounded-full text-white" style={{ background: "var(--gradient-card)" }}>
              <Link to="/check-in">New Check-In</Link>
            </Button>
          </div>
        </GlassCard>

        {/* Mood trend */}
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-muted-foreground">Mood Trend</div>
              <div className="text-lg font-semibold">{hasData ? `Last ${recent.length} check-ins` : "Last 7 days (demo)"}</div>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs">Avg {avgMood.toFixed(1)} / 5</span>
          </div>
          <div className="mt-4 h-52">
            <ResponsiveContainer>
              <LineChart data={trend}>
                <defs>
                  <linearGradient id="moodGrad" x1="0" x2="1">
                    <stop offset="0%" stopColor="oklch(0.56 0.22 268)" />
                    <stop offset="100%" stopColor="oklch(0.78 0.13 200)" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="day" stroke="currentColor" fontSize={12} />
                <YAxis stroke="currentColor" fontSize={12} domain={[0, 5]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Line type="monotone" dataKey="mood" stroke="url(#moodGrad)" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <Stat icon={Moon} label="Sleep Quality" value={`${avgSleep.toFixed(1)}h`} sub={avgSleep < 6 ? "Needs attention" : "Healthy"} pct={Math.min(100, (avgSleep / 9) * 100)} />
        </GlassCard>
        <GlassCard>
          <Stat icon={Clock} label="Deadline Pressure" value={avgPressure >= 7 ? "High" : avgPressure >= 4 ? "Medium" : "Low"} sub="This week" pct={(avgPressure / 10) * 100} />
        </GlassCard>
        <GlassCard>
          <Stat icon={Battery} label="Energy Level" value={avgEnergy >= 7 ? "High" : avgEnergy >= 4 ? "Medium" : "Low"} sub={avgEnergy < 5 ? "Recharging needed" : "Steady"} pct={(avgEnergy / 10) * 100} />
        </GlassCard>

        {/* Recommended Module */}
        <GlassCard className="lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-primary">Recommended Module</div>
              <h3 className="mt-1 text-xl font-semibold">Breaking Big Tasks into Small Steps</h3>
              <p className="mt-1 text-sm text-muted-foreground">4 min · Visual Simulation. A gentle method to unblock from overwhelm.</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <BookOpen className="h-4 w-4" /> 60% complete
                <div className="ml-2 h-1.5 w-32 rounded-full bg-muted"><div className="h-full w-[60%] rounded-full" style={{ background: "var(--gradient-card)" }} /></div>
              </div>
            </div>
            <Button asChild className="rounded-full text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-card)" }}>
              <Link to="/learning">Start Module <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </GlassCard>

        {/* Mindy preview */}
        <GlassCard>
          <div className="flex items-start gap-4">
            <div className="shrink-0"><Mindy size={86} /></div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs">
                <MessageCircleHeart className="h-3.5 w-3.5 text-primary" />
                <span className="font-semibold">Mindy</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-600">Online</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">"Looks like your deadline pressure is high. Want to break today's task into smaller steps?"</p>
              <Button asChild variant="outline" size="sm" className="mt-3 rounded-full">
                <Link to="/companion">Chat with Mindy</Link>
              </Button>
            </div>
          </div>
        </GlassCard>

        {/* Achievement */}
        <GlassCard>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-md" style={{ background: "var(--gradient-mint)" }}>
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Level</div>
              <div className="font-semibold">Self-Awareness L{level}</div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
            <Zap className="h-3.5 w-3.5 text-primary" /> {xp} XP earned
          </div>
          <div className="mt-2 text-xs">{completedModules.length} modules · {quizzes.length} quizzes</div>
          <div className="mt-2 h-1.5 rounded-full bg-muted"><div className="h-full rounded-full" style={{ width: `${((xp % 500) / 500) * 100}%`, background: "var(--gradient-card)" }} /></div>
        </GlassCard>

        {/* Weekly reflection */}
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
            <NotebookPen className="h-3.5 w-3.5" /> Weekly Reflection
          </div>
          <p className="mt-3 text-sm leading-relaxed">
            This week, pressure increased when deadlines overlapped with low sleep. Wednesday and Thursday felt the heaviest. After splitting tasks on Friday, mood started recovering.
          </p>
        </GlassCard>
      </div>
    </AppShell>
  );
}

function Stat({ icon: Icon, label, value, sub, pct }: any) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground"><Icon className="h-4 w-4" />{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-xs text-muted-foreground">{sub}</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-muted">
        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, ease: "easeOut" }} className="h-full rounded-full" style={{ background: "var(--gradient-card)" }} />
      </div>
    </div>
  );
}