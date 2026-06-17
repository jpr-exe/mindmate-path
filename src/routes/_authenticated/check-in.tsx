import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Sparkles, ArrowRight } from "lucide-react";
import {
  useCheckIns,
  useCompletedModules,
  useQuizAttempts,
  useUnlockedBadges,
  computeStressScore,
  bandFromScore,
  BADGES,
} from "@/lib/mindmate-store";

export const Route = createFileRoute("/_authenticated/check-in")({
  head: () => ({ meta: [{ title: "Daily Check-In — MindMate Academy" }] }),
  component: CheckIn,
});

const moods = [
  { e: "😊", l: "Calm", s: 5 },
  { e: "🙂", l: "Okay", s: 4 },
  { e: "😐", l: "Flat", s: 3 },
  { e: "😟", l: "Anxious", s: 2 },
  { e: "😫", l: "Overwhelmed", s: 1 },
];
const loads = ["Light", "Normal", "Heavy", "Too much"];
const focus = ["Focused", "Distracted", "Tired", "Avoiding tasks", "Mentally stuck"];
const feelings = ["Overthinking", "Guilty", "Pressured", "Empty", "Motivated", "Confused"];

function CheckIn() {
  const [mood, setMood] = useState("Anxious");
  const [sleep, setSleep] = useState([6]);
  const [energy, setEnergy] = useState([5]);
  const [pressure, setPressure] = useState([7]);
  const [load, setLoad] = useState("Heavy");
  const [foc, setFoc] = useState<string[]>(["Distracted"]);
  const [feel, setFeel] = useState<string[]>(["Overthinking"]);
  const [reflection, setReflection] = useState("");
  const [result, setResult] = useState<null | { score: number; band: ReturnType<typeof bandFromScore> }>(null);

  const [checkins, setCheckins] = useCheckIns();
  const [completed] = useCompletedModules();
  const [quizzes] = useQuizAttempts();
  const [unlocked, setUnlocked] = useUnlockedBadges();

  const toggle = (set: any, val: string, list: string[]) =>
    set(list.includes(val) ? list.filter(x => x !== val) : [...list, val]);

  const onSave = () => {
    const moodScore = moods.find((m) => m.l === mood)?.s ?? 3;
    const score = computeStressScore({
      mood, moodScore, sleep: sleep[0], energy: energy[0], pressure: pressure[0],
      load, focus: foc, feelings: feel, reflection,
    });
    const band = bandFromScore(score);
    const entry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      mood, moodScore,
      sleep: sleep[0], energy: energy[0], pressure: pressure[0],
      load, focus: foc, feelings: feel, reflection,
      stressScore: score,
    };
    const next = [...checkins, entry];
    setCheckins(next);
    setResult({ score, band });
    toast.success("Check-in saved", { description: `Stress signal: ${score}/100 · ${band.label}` });

    const stats = { checkins: next, completedModules: completed, quizzes };
    BADGES.forEach((b) => {
      if (!unlocked.includes(b.id) && b.check(stats) >= 1) {
        setUnlocked((u) => [...u, b.id]);
        setTimeout(() => toast(`🏆 Badge unlocked: ${b.name}`, { description: b.desc }), 300);
      }
    });
  };

  return (
    <AppShell title="Daily Academic Check-In" subtitle="Answer a few quick questions to understand your academic pressure today.">
      <div className="grid gap-5 lg:grid-cols-2">
        <GlassCard>
          <h3 className="font-semibold">Mood Today</h3>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {moods.map(m => (
              <button key={m.l} onClick={() => setMood(m.l)} className={cn("rounded-2xl border p-3 text-center transition-all", mood === m.l ? "border-primary bg-primary/10 shadow-[var(--shadow-glow)]" : "border-border hover:bg-accent/30")}>
                <div className="text-2xl">{m.e}</div>
                <div className="mt-1 text-[10px] font-medium">{m.l}</div>
              </button>
            ))}
          </div>
        </GlassCard>
        <GlassCard>
          <SliderRow label="Sleep Hours" value={sleep[0]} unit="h" onChange={setSleep} min={0} max={10} />
          <SliderRow label="Energy Level" value={energy[0]} onChange={setEnergy} min={1} max={10} />
          <SliderRow label="Deadline Pressure" value={pressure[0]} onChange={setPressure} min={1} max={10} />
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold">Assignment Load</h3>
          <ChipRow items={loads} value={[load]} onClick={(v: string) => setLoad(v)} />
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold">Focus Condition</h3>
          <ChipRow items={focus} value={foc} onClick={(v: string) => toggle(setFoc, v, foc)} />
        </GlassCard>

        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold">Dominant Feeling</h3>
          <ChipRow items={feelings} value={feel} onClick={(v: string) => toggle(setFeel, v, feel)} />
          <div className="mt-6">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Reflection (optional)</label>
            <Textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="What triggered this feeling today? What would help?"
              maxLength={500}
              className="mt-2 rounded-2xl"
            />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button onClick={onSave} size="lg" className="rounded-full text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-card)" }}>
                <Sparkles className="mr-2 h-4 w-4" /> Save Check-In
              </Button>
              <p className="text-xs text-muted-foreground">{checkins.length} saved · stored on this device</p>
            </div>
          </div>
        </GlassCard>

        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-3xl p-8 text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-hero)" }}>
                <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
                  <div className="text-center">
                    <div className="text-xs uppercase tracking-wider opacity-80">Academic Stress Score</div>
                    <div className="mt-1 text-6xl font-bold">{result.score}</div>
                    <div className="text-sm opacity-80">/ 100 · Early Burnout: {result.band.label}</div>
                  </div>
                  <div className="space-y-3 text-sm">
                    <p><span className="font-semibold">Reflection:</span> {generateReflection(result.score, feel, pressure[0], sleep[0])}</p>
                    <p><span className="font-semibold">Suggested next step:</span> {suggestNext(result.score)}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Button asChild className="rounded-full bg-white text-foreground hover:bg-white/90">
                        <Link to="/learning">Open Module <ArrowRight className="ml-2 h-4 w-4" /></Link>
                      </Button>
                      <Button asChild variant="outline" className="rounded-full border-white/40 bg-white/10 text-white hover:bg-white/20">
                        <Link to="/tracker">View Trends</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppShell>
  );
}

function generateReflection(score: number, feel: string[], pressure: number, sleep: number) {
  const bits: string[] = [];
  if (pressure >= 7) bits.push("deadline pressure is high");
  if (sleep < 6) bits.push("sleep is below recovery threshold");
  if (feel.includes("Overthinking")) bits.push("your mind is in loop mode");
  if (feel.includes("Guilty")) bits.push("guilt is amplifying the load");
  if (!bits.length) bits.push("you're holding steady today");
  return `${score >= 60 ? "It looks like" : "Today,"} ${bits.join(", ")}.`;
}
function suggestNext(score: number) {
  if (score >= 80) return "Try the 2-minute breathing reset, then reach out to a trusted person.";
  if (score >= 60) return "Break one task into a 10-minute first step, then take a real break.";
  if (score >= 35) return "Pick one micro-learning module and protect a 25-minute deep-work block.";
  return "Keep your rhythm — a short reflection or learning module will compound this week.";
}

function SliderRow({ label, value, unit = "", onChange, min, max }: any) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="mb-2 flex items-center justify-between text-sm"><span className="font-medium">{label}</span><span className="font-mono text-muted-foreground">{value}{unit}</span></div>
      <Slider value={[value]} min={min} max={max} step={0.5} onValueChange={onChange} />
    </div>
  );
}

function ChipRow({ items, value, onClick }: any) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((it: string) => {
        const active = value.includes(it);
        return (
          <button key={it} onClick={() => onClick(it)} className={cn("rounded-full border px-4 py-2 text-sm transition-all", active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent/40")}>{it}</button>
        );
      })}
    </div>
  );
}