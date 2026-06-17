import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { Button } from "@/components/ui/button";
import { quizQuestions } from "@/lib/mindmate-data";
import { Flame, Zap, Trophy, Check, X, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/quiz")({
  head: () => ({ meta: [{ title: "Scenario Quiz — MindMate Academy" }] }),
  component: Quiz,
});

function Quiz() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = quizQuestions[idx];

  const onPick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correct) setScore(s => s + 1);
  };

  const next = () => {
    if (idx + 1 >= quizQuestions.length) setDone(true);
    else { setIdx(idx + 1); setPicked(null); }
  };

  const reset = () => { setIdx(0); setPicked(null); setScore(0); setDone(false); };

  return (
    <AppShell title="Scenario-Based Quiz" subtitle="Practice healthier decisions through academic life scenarios.">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex-1">
            <div className="h-2 rounded-full bg-muted">
              <motion.div className="h-full rounded-full" style={{ background: "var(--gradient-card)" }} animate={{ width: `${((idx + (done ? 1 : 0)) / quizQuestions.length) * 100}%` }} />
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600"><Zap className="h-3 w-3" /> {score * 50} XP</span>
          <span className="flex items-center gap-1 rounded-full bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-600"><Flame className="h-3 w-3" /> 3 streak</span>
        </div>

        {!done ? (
          <GlassCard>
            <div className="text-xs uppercase tracking-wider text-primary">Question {idx + 1} of {quizQuestions.length}</div>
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
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary">Feedback</div>
                  <p className="mt-1 text-sm">{q.feedback}</p>
                  <Button onClick={next} className="mt-4 rounded-full text-white" style={{ background: "var(--gradient-card)" }}>
                    {idx + 1 >= quizQuestions.length ? "See Results" : "Next Question"}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        ) : (
          <GlassCard className="text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-card)" }}>
              <Trophy className="h-10 w-10" />
            </div>
            <h2 className="mt-4 text-2xl font-bold">Great reflection!</h2>
            <p className="text-sm text-muted-foreground">You scored {score} / {quizQuestions.length} · {score * 50} XP gained</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-4 py-2 text-sm font-semibold text-amber-600">🏅 Badge unlocked: Decision Practice</div>
            <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">Recommended next: <span className="font-semibold text-foreground">Managing Deadline Pressure</span></p>
            <Button onClick={reset} variant="outline" className="mt-6 rounded-full"><RotateCcw className="mr-2 h-4 w-4" /> Try Again</Button>
          </GlassCard>
        )}
      </div>
    </AppShell>
  );
}