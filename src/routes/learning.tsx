import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { Button } from "@/components/ui/button";
import { learningModules } from "@/lib/mindmate-data";
import { Play, Clock, BookOpen, Headphones, Video, Sparkles, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/learning")({
  head: () => ({ meta: [{ title: "Micro Learning — MindMate Academy" }] }),
  component: Learning,
});

const iconFor = (t: string) => t.includes("Audio") ? Headphones : t.includes("Video") ? Video : t.includes("Animation") ? Sparkles : BookOpen;

function Learning() {
  return (
    <AppShell title="Micro Learning Modules" subtitle="Short multimedia lessons to help you understand academic burnout and coping strategies.">
      {/* Featured player */}
      <GlassCard className="mb-6">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative aspect-video overflow-hidden rounded-2xl shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-hero)" }}>
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <div className="absolute inset-0 grid place-items-center">
              <button className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-foreground shadow-2xl transition hover:scale-110">
                <Play className="ml-1 h-7 w-7" />
              </button>
            </div>
            <div className="absolute bottom-4 left-4 text-white">
              <div className="text-xs opacity-80">Featured · 2D Animation</div>
              <div className="text-lg font-semibold">Understanding Academic Burnout</div>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-primary">Now Playing</div>
            <h3 className="mt-1 text-2xl font-bold">Understanding Academic Burnout</h3>
            <p className="mt-2 text-sm text-muted-foreground">A 4-minute animated lesson that helps you recognize early signals like persistent exhaustion, cynicism about studies, and reduced sense of progress.</p>

            <div className="mt-5 rounded-2xl border border-border/60 bg-secondary/40 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Key takeaways</div>
              <ul className="mt-2 space-y-1.5 text-sm">
                <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" /> Burnout is gradual, not sudden.</li>
                <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" /> Resting is part of recovery, not weakness.</li>
                <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" /> Small actions beat ideal plans.</li>
              </ul>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background px-3 py-1.5 text-xs"><Headphones className="h-3.5 w-3.5" /> Audio: 2-min Breathing</div>
              <Button size="sm" className="rounded-full text-white" style={{ background: "var(--gradient-card)" }}>Complete Module</Button>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {learningModules.map((m, i) => {
          const Icon = iconFor(m.type);
          return (
            <GlassCard key={m.id} delay={i * 0.06}>
              <div className={`mb-4 grid aspect-video place-items-center overflow-hidden rounded-2xl bg-gradient-to-br ${m.color}`}>
                <Icon className="h-10 w-10 text-white/90" />
              </div>
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <Clock className="h-3 w-3" /> {m.duration} · {m.type}
              </div>
              <h3 className="mt-1 text-base font-semibold">{m.title}</h3>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <div className="h-1.5 flex-1 rounded-full bg-muted">
                  <div className="h-full rounded-full" style={{ width: `${m.progress}%`, background: "var(--gradient-card)" }} />
                </div>
                <span className="text-muted-foreground">{m.progress}%</span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-medium">🏅 {m.badge}</span>
                <Button size="sm" variant="ghost" className="rounded-full">Start <ChevronRight className="ml-1 h-4 w-4" /></Button>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </AppShell>
  );
}