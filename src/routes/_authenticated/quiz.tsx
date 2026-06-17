import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { Button } from "@/components/ui/button";
import { quizQuestions, type Difficulty } from "@/lib/mindmate-data";
import { Flame, Zap, Trophy, Check, X, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useQuizAttempts, useCheckIns, useCompletedModules, useUnlockedBadges, BADGES } from "@/lib/mindmate-store";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/quiz")({
  head: () => ({ meta: [{ title: "Scenario Quiz — MindMate Academy" }] }),
  component: Quiz,
});

const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"] as const;
type Filter = (typeof DIFFICULTIES)[number];

function Quiz() {
  const [filter, setFilter] = useState<Filter>("All");
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [picks, setPicks] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [attempts, setAttempts] = useQuizAttempts();
  const [checkins] = useCheckIns();
  const [completed] = useCompletedModules();
  const [unlocked, setUnlocked] = useUnlockedBadges();

  const questions = useMemo(
    () => quizQuestions.filter((q) => filter === "All" || q.difficulty === filter),
    [filter],
  );
  const q = questions[idx];
  const score = picks.reduce((a, p, i) => a + (p === questions[i].correct ? 1 : 0), 0);
  const xp = picks.reduce((a, p, i) => a + (p === questions[i].correct ? questions[i].xp : 0), 0);

  const onPick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    setPicks((p) => [...p, i]);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
      const details = questions.map((qq, i) => ({
        scenario: qq.scenario,
        pickedLabel: qq.options[picks[i]] ?? "—",
        correctLabel: qq.options[qq.correct],
        ok: picks[i] === qq.correct,
        topic: qq.topic,
      }));
      const nextAttempts = [
        ...attempts,
        {
          id: crypto.randomUUID(),
          date: new Date().toISOString(),
          difficulty: filter,
          correct: score,
          total: questions.length,
          xp,
          details,
        },
      ];
      setAttempts(nextAttempts);
      const stats = { checkins, completedModules: completed, quizzes: nextAttempts };
      BADGES.forEach((b) => {
        if (!unlocked.includes(b.id) && b.check(stats) >= 1) {
          setUnlocked((u) => [...u, b.id]);
          setTimeout(() => toast(`🏆 Badge unlocked: ${b.name}`, { description: b.desc }), 300);
        }
      });
    } else {
      setIdx(idx + 1); setPicked(null);
    }
  };

  const reset = () => { setIdx(0); setPicked(null); setPicks([]); setDone(false); setStarted(false); };

  if (!started) {
    return (
      <AppShell title="Scenario-Based Quiz" subtitle="Practice healthier decisions through realistic academic scenarios.">
        <GlassCard className="mx-auto max-w-2xl">
          <h2 className="text-xl font-bold">Choose difficulty</h2>
          <p className="mt-1 text-sm text-muted-foreground">Each correct answer rewards XP. Harder questions = more XP.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {DIFFICULTIES.map((d) => {
              const count = d === "All" ? quizQuestions.length : quizQuestions.filter((x) => x.difficulty === d).length;
              const xpTotal = (d === "All" ? quizQuestions : quizQuestions.filter((x) => x.difficulty === d)).reduce((a, x) => a + x.xp, 0);
              return (
                <motion.button
                  key={d}
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setFilter(d)}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition-all",
                    filter === d ? "border-primary bg-primary/10 shadow-[var(--shadow-glow)]" : "border-border hover:bg-accent/30",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{d}</span>
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{count} qs · {xpTotal} XP</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {d === "Easy" && "Warm up your awareness."}
                    {d === "Medium" && "Common academic pressure decisions."}
                    {d === "Hard" && "Nuanced self-talk and recovery calls."}
                    {d === "All" && "Full mix of scenarios."}
                  </p>
                </motion.button>
              );
            })}
          </div>
          <Button onClick={() => setStarted(true)} size="lg" className="mt-6 w-full rounded-full text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-card)" }}>
            Start Quiz · {questions.length} questions
          </Button>
          {attempts.length > 0 && (
            <div className="mt-6 border-t border-border/60 pt-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recent attempts</div>
              <div className="mt-2 space-y-2">
                {attempts.slice(-3).reverse().map((a) => (
                  <div key={a.id} className="flex items-center justify-between rounded-xl border border-border/60 bg-secondary/30 px-3 py-2 text-xs">
                    <span>{a.difficulty} · {new Date(a.date).toLocaleDateString()}</span>
                    <span className="font-semibold">{a.correct}/{a.total} · {a.xp} XP</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </GlassCard>
      </AppShell>
    );
  }

  return (
    <AppShell title="Scenario-Based Quiz" subtitle="Practice healthier decisions through academic life scenarios.">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex-1">
            <div className="h-2 rounded-full bg-muted">
              <motion.div className="h-full rounded-full" style={{ background: "var(--gradient-card)" }} animate={{ width: `${((idx + (done ? 1 : 0)) / questions.length) * 100}%` }} />
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600"><Zap className="h-3 w-3" /> {xp} XP</span>
          <span className="flex items-center gap-1 rounded-full bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-600"><Flame className="h-3 w-3" /> {filter}</span>
        </div>

        {!done ? (
          <GlassCard>
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-wider text-primary">Question {idx + 1} of {questions.length}</div>
              <span className={cn(
                "rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                q.difficulty === "Easy" && "bg-emerald-500/15 text-emerald-600",
                q.difficulty === "Medium" && "bg-amber-500/15 text-amber-600",
                q.difficulty === "Hard" && "bg-rose-500/15 text-rose-600",
              )}>{q.difficulty} · {q.xp} XP</span>
            </div>
            <h2 className="mt-2 text-xl font-semibold leading-snug">{q.scenario}</h2>
            <div className="mt-6 space-y-3">
              {q.options.map((o, i) => {
                const isPicked = picked === i;
                const isCorrect = picked !== null && i === q.correct;
                const wrong = isPicked && i !== q.correct;
                return (
                  <motion.button key={i} whileTap={{ scale: 0.98 }} onClick={() => onPick(i)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl border p-4 text-left text-sm transition-all",
                      picked === null && "border-border hover:border-primary hover:bg-primary/5",
                      isCorrect && "border-emerald-500 bg-emerald-500/10",
                      wrong && "border-rose-500 bg-rose-500/10",
                      picked !== null && !isCorrect && !wrong && "opacity-60"
                    )}>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border/60 text-xs font-bold">{String.fromCharCode(65 + i)}</span>
                    <span className="flex-1">{o}</span>
                    {isCorrect && <Check className="h-5 w-5 text-emerald-500" />}
                    {wrong && <X className="h-5 w-5 text-rose-500" />}
                  </motion.button>
                );
              })}
            </div>
            <AnimatePresence>
              {picked !== null && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-2xl border border-border/60 bg-secondary/40 p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {picked === q.correct ? "Correct" : "Reflection"}
                  </div>
                  <p className="mt-1 text-sm">{q.feedback}</p>
                  <Button onClick={next} className="mt-4 rounded-full text-white" style={{ background: "var(--gradient-card)" }}>
                    {idx + 1 >= questions.length ? "See Results" : "Next Question"}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        ) : (
          <GlassCard>
            <div className="text-center">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-card)" }}>
                <Trophy className="h-10 w-10" />
              </div>
              <h2 className="mt-4 text-2xl font-bold">Great reflection!</h2>
              <p className="text-sm text-muted-foreground">
                You scored {score} / {questions.length} · {xp} XP · {Math.round((score / questions.length) * 100)}% accuracy
              </p>
            </div>
            <div className="mt-6 space-y-3">
              {questions.map((qq, i) => {
                const ok = picks[i] === qq.correct;
                return (
                  <div key={i} className={cn("rounded-2xl border p-4 text-sm", ok ? "border-emerald-500/40 bg-emerald-500/5" : "border-rose-500/40 bg-rose-500/5")}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{qq.topic} · {qq.difficulty}</span>
                      {ok ? <Check className="h-4 w-4 text-emerald-500" /> : <X className="h-4 w-4 text-rose-500" />}
                    </div>
                    <p className="mt-1 font-medium">{qq.scenario}</p>
                    <p className="mt-2 text-xs"><span className="font-semibold">Your answer:</span> {qq.options[picks[i]] ?? "—"}</p>
                    {!ok && <p className="mt-1 text-xs"><span className="font-semibold">Better choice:</span> {qq.options[qq.correct]}</p>}
                    <p className="mt-2 text-xs text-muted-foreground">{qq.feedback}</p>
                  </div>
                );
              })}
            </div>
            <Button onClick={reset} variant="outline" className="mt-6 w-full rounded-full"><RotateCcw className="mr-2 h-4 w-4" /> Try Again</Button>
          </GlassCard>
        )}
      </div>
    </AppShell>
  );
}