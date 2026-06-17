import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { weeklyMood } from "@/lib/mindmate-data";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tracker")({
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
  return (
    <AppShell title="Mood Tracker" subtitle="Understand your emotional and academic patterns over time.">
      <div className="mb-5 flex flex-wrap gap-2">
        {["7 Days", "30 Days", "Semester"].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={cn("rounded-full border px-4 py-1.5 text-xs font-medium transition", filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent/40")}>{f}</button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <GlassCard>
          <h3 className="font-semibold">Weekly Mood Trend</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <LineChart data={weeklyMood}>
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
              <BarChart data={weeklyMood}>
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
              <AreaChart data={weeklyMood}>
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
          <h3 className="font-semibold">Monthly Reflection Summary</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <Mini label="Most common feeling" value="Overthinking" />
            <Mini label="Average sleep" value="5.8 h" />
            <Mini label="Highest pressure day" value="Thursday" />
            <Mini label="Best recovery activity" value="Breathing guide" />
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold">Reflection History</h3>
          <div className="mt-4 space-y-3">
            {reflections.map(r => (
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