import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { weeklyMood } from "@/lib/mindmate-data";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import { cn } from "@/lib/utils";
import { useCheckIns } from "@/lib/mindmate-store";

export const Route = createFileRoute("/_authenticated/tracker")({
  head: () => ({ meta: [{ title: "Mood Tracker — MindMate Academy" }] }),
  component: Tracker,
});

const reflections = [
  { day: "Monday", text: "Calm, low pressure.", tone: "from-emerald-500 to-cyan-500" },
  { day: "Tuesday", text: "Tired, assignment load rising.", tone: "from-cyan-500 to-blue-500" },
  { day: "Wednesday", text: "Overthinking, low sleep.", tone: "from-violet-500 to-fuchsia-500" },
  { day: "Thursday", text: "Overwhelmed, deadline pressure high.", tone: "from-rose-500 to-orange-500" },
  { day: "Friday", text: "Better after task breakdown.", tone: "from-amber-500 to-emerald-500" },
];

function Tracker() {
  const [filter, setFilter] = useState("7 Days");
  const [checkins] = useCheckIns();

  const limit = filter === "7 Days" ? 7 : filter === "30 Days" ? 30 : 120;
  const data = useMemo(() => {
    if (checkins.length === 0) return weeklyMood;
    return checkins.slice(-limit).map((c) => ({
      day: new Date(c.date).toLocaleDateString(undefined, { weekday: "short", day: "numeric" }),
      mood: c.moodScore,
      sleep: c.sleep,
      energy: c.energy,
      pressure: c.pressure,
    }));
  }, [checkins, limit]);

  const realReflections = checkins.slice(-5).reverse().map((c, i) => ({
    day: new Date(c.date).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" }),
    text: c.reflection || `${c.mood} · stress ${c.stressScore}/100 · ${c.feelings.slice(0,2).join(", ")}`,
    tone: ["from-emerald-500 to-cyan-500", "from-cyan-500 to-blue-500", "from-violet-500 to-fuchsia-500", "from-rose-500 to-orange-500", "from-amber-500 to-emerald-500"][i % 5],
  }));
  const display = realReflections.length ? realReflections : reflections;

  const avgSleep = data.reduce((a, d) => a + d.sleep, 0) / data.length;
  const mostFeel = mostFrequent(checkins.flatMap(c => c.feelings)) || "Overthinking";
  const peakDay = data.reduce((max, d) => (d.pressure > max.pressure ? d : max), data[0]).day;

  return (
    <AppShell title="Mood Tracker" subtitle="Understand your emotional and academic patterns over time.">
      <div className="mb-5 flex flex-wrap gap-2">
        {["7 Days", "30 Days", "Semester"].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={cn("rounded-full border px-4 py-1.5 text-xs font-medium transition", filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent/40")}>{f}</button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <GlassCard>
          <h3 className="font-semibold">Mood Trend {checkins.length === 0 && <span className="ml-1 text-[10px] font-normal text-muted-foreground">(demo data)</span>}</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="day" fontSize={12} /><YAxis domain={[0, 5]} fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <Line type="monotone" dataKey="mood" stroke="oklch(0.56 0.22 268)" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold">Energy vs Sleep</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="day" fontSize={12} /><YAxis fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12 }} /><Legend />
                <Bar dataKey="energy" fill="oklch(0.56 0.22 268)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="sleep" fill="oklch(0.78 0.13 200)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold">Deadline Pressure</h3>
          <div className="mt-4 h-56">
            <ResponsiveContainer>
              <AreaChart data={data}>
                <defs><linearGradient id="p" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="oklch(0.74 0.13 295)" stopOpacity={0.6} /><stop offset="100%" stopColor="oklch(0.74 0.13 295)" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="day" fontSize={12} /><YAxis fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12 }} />
                <Area type="monotone" dataKey="pressure" stroke="oklch(0.74 0.13 295)" strokeWidth={3} fill="url(#p)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold">Reflection Summary</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <Mini label="Most common feeling" value={mostFeel} />
            <Mini label="Average sleep" value={`${avgSleep.toFixed(1)} h`} />
            <Mini label="Highest pressure day" value={peakDay} />
            <Mini label="Best recovery activity" value="Breathing guide" />
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold">Reflection History</h3>
          <div className="mt-4 space-y-3">
            {display.map(r => (
              <div key={r.day} className="flex items-center gap-3">
                <div className={`h-9 w-1.5 rounded-full bg-gradient-to-b ${r.tone}`} />
                <div className="min-w-0 flex-1"><div className="text-sm font-semibold">{r.day}</div><div className="text-xs text-muted-foreground">{r.text}</div></div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2 text-white" >
          <div className="rounded-2xl p-5" style={{ background: "var(--gradient-hero)" }}>
            <div className="text-xs uppercase tracking-wider opacity-80">Insight</div>
            <p className="mt-2 text-base">Your stress level tends to rise when sleep decreases and deadline pressure increases. Try planning one small task before opening your phone in the morning.</p>
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border/60 p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm font-semibold">{value}</div>
    </div>
  );
}

function mostFrequent(arr: string[]) {
  const m = new Map<string, number>();
  arr.forEach(v => m.set(v, (m.get(v) || 0) + 1));
  let best: string | undefined; let n = 0;
  m.forEach((c, k) => { if (c > n) { n = c; best = k; } });
  return best;
}