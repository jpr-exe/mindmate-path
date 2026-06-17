import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/check-in")({
  head: () => ({ meta: [{ title: "Daily Check-In — MindMate Academy" }] }),
  component: CheckIn,
});

const moods = [
  { e: "😊", l: "Calm" }, { e: "🙂", l: "Okay" }, { e: "😐", l: "Flat" },
  { e: "😟", l: "Anxious" }, { e: "😫", l: "Overwhelmed" },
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
  const [result, setResult] = useState(false);

  const toggle = (set: any, val: string, list: string[]) =>
    set(list.includes(val) ? list.filter(x => x !== val) : [...list, val]);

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
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button onClick={() => { setResult(true); toast.success("Check-in saved successfully."); }} size="lg" className="rounded-full text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-card)" }}>
              <Sparkles className="mr-2 h-4 w-4" /> Generate Reflection
            </Button>
            <p className="text-xs text-muted-foreground">Takes ~30 seconds.</p>
          </div>
        </GlassCard>

        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2">
              <div className="relative overflow-hidden rounded-3xl p-8 text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-hero)" }}>
                <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
                  <div className="text-center">
                    <div className="text-xs uppercase tracking-wider opacity-80">Academic Stress Score</div>
                    <div className="mt-1 text-6xl font-bold">68</div>
                    <div className="text-sm opacity-80">/ 100 · Early Burnout: Moderate</div>
                  </div>
                  <div className="space-y-3 text-sm">
                    <p><span className="font-semibold">Reflection:</span> You may be carrying more academic pressure than usual today, especially from deadlines and low energy.</p>
                    <p><span className="font-semibold">Recommended coping:</span> Try a 10-minute task breakdown and a 2-minute breathing guide before starting.</p>
                    <p><span className="font-semibold">Suggested module:</span> Managing Deadline Pressure</p>
                    <p><span className="font-semibold">Suggested action:</span> Talk to a trusted friend or campus support if this feeling continues.</p>
                    <Button asChild className="mt-2 rounded-full bg-white text-foreground hover:bg-white/90">
                      <a href="/learning">Open Module <ArrowRight className="ml-2 h-4 w-4" /></a>
                    </Button>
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