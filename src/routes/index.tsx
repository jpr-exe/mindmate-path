import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Sparkles, BookOpen, MessageCircleHeart, ClipboardCheck, LineChart, Trophy, LifeBuoy,
  Calendar, Headphones, Laptop, BrainCircuit, ArrowRight, ShieldCheck, HeartPulse,
  Video, Music, BarChart3, BadgeCheck, Activity, ChevronRight, Book,
} from "lucide-react";
import { Logo } from "@/components/mindmate/Logo";
import { Mindy } from "@/components/mindmate/Mindy";
import { ThemeToggle } from "@/components/mindmate/ThemeToggle";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { RingProgress } from "@/components/mindmate/RingProgress";
import { ParticleField } from "@/components/mindmate/ParticleField";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MindMate Academy — AI Multimedia Companion for Student Wellness" },
      { name: "description", content: "AI-powered multimedia companion that helps students recognize academic burnout signals, reflect on emotions, learn coping strategies, and access support early." },
      { property: "og:title", content: "MindMate Academy" },
      { property: "og:description", content: "AI-powered multimedia companion for student academic wellness." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <Multimedia />
      <Safety />
      <CTA />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/40 glass">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 lg:px-8">
        <Link to="/" className="min-w-0"><Logo /></Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">Features</a>
          <Link to="/dashboard" className="hover:text-foreground">Dashboard</Link>
          <Link to="/learning" className="hover:text-foreground">Learning</Link>
          <Link to="/help" className="hover:text-foreground">Help</Link>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="rounded-full text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-card)" }}>
            <Link to="/check-in">Start Check-In</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <ParticleField count={36} />
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full blur-3xl animate-float" style={{ background: "var(--gradient-lavender)", opacity: 0.4 }} />
      <div className="absolute -right-32 top-40 h-96 w-96 rounded-full blur-3xl animate-float" style={{ background: "var(--gradient-mint)", opacity: 0.3, animationDelay: "2s" }} />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex flex-col justify-center">
          <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-border/60 glass px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            AI Multimedia Wellness Companion
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            <span className="gradient-text">MindMate Academy</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            An AI-powered multimedia companion that helps students recognize academic burnout signals, reflect on emotions, learn coping strategies, and access support early.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-6 text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-card)" }}>
              <Link to="/check-in">Start Daily Check-In <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-6 glass">
              <Link to="/dashboard">View Dashboard Demo</Link>
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Not a diagnosis</span>
            <span className="flex items-center gap-2"><HeartPulse className="h-4 w-4 text-primary" /> Referral-first</span>
            <span className="flex items-center gap-2"><BrainCircuit className="h-4 w-4 text-primary" /> Multimedia learning</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative">
          <div className="absolute -top-6 right-2 z-20 hidden lg:block">
            <Mindy size={140} variant="wave" />
          </div>
          <DashboardPreview />
          {/* floating icons */}
          {[
            { Icon: Book, top: "5%", left: "-3%", delay: 0 },
            { Icon: Calendar, top: "20%", right: "-4%", delay: 1 },
            { Icon: Headphones, bottom: "20%", left: "-5%", delay: 2 },
            { Icon: Laptop, bottom: "5%", right: "-3%", delay: 0.5 },
            { Icon: Sparkles, top: "45%", right: "-6%", delay: 1.5 },
            { Icon: MessageCircleHeart, top: "60%", left: "-5%", delay: 2.5 },
          ].map(({ Icon, delay, ...pos }, i) => (
            <motion.div key={i}
              className="absolute grid h-11 w-11 place-items-center rounded-2xl glass-strong shadow-[var(--shadow-card)]"
              style={pos as any}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay, ease: "easeInOut" }}
            >
              <Icon className="h-5 w-5 text-primary" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function DashboardPreview() {
  return (
    <div className="relative rounded-3xl border border-border/60 glass-strong p-5 shadow-[var(--shadow-glow)]">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 flex items-center justify-between rounded-2xl p-4 text-white" style={{ background: "var(--gradient-hero)" }}>
          <div>
            <div className="text-xs opacity-80">Burnout Signal Score</div>
            <div className="text-3xl font-bold">62</div>
            <div className="text-xs opacity-80">Status: Moderate</div>
          </div>
          <RingProgress value={62} size={84} stroke={9} label="" />
        </div>
        <div className="rounded-2xl border border-border/50 p-3">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Mood trend</div>
          <MiniChart />
        </div>
        <div className="rounded-2xl border border-border/50 p-3">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Sleep</div>
          <div className="mt-1 text-xl font-bold">5.8h</div>
          <div className="text-[10px] text-muted-foreground">Needs attention</div>
          <div className="mt-2 h-1.5 rounded-full bg-muted">
            <div className="h-full w-2/3 rounded-full" style={{ background: "var(--gradient-mint)" }} />
          </div>
        </div>
        <div className="col-span-2 flex items-center gap-3 rounded-2xl border border-border/50 p-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: "var(--gradient-lavender)" }}>
            <MessageCircleHeart className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold">Mindy</div>
            <div className="truncate text-[11px] text-muted-foreground">Deadline pressure high. Want to break today's task into smaller steps?</div>
          </div>
        </div>
        <div className="rounded-2xl border border-border/50 p-3">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Recommended</div>
          <div className="mt-1 text-xs font-semibold">Breaking Big Tasks</div>
          <div className="text-[10px] text-muted-foreground">4 min · 2D Animation</div>
        </div>
        <div className="rounded-2xl border border-border/50 p-3">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Badge</div>
          <div className="mt-1 flex items-center gap-2"><Trophy className="h-4 w-4 text-[color:var(--brand-yellow)]" /><span className="text-xs font-semibold">3-Day Streak</span></div>
          <div className="text-[10px] text-muted-foreground">+240 XP · Level 2</div>
        </div>
      </div>
    </div>
  );
}

function MiniChart() {
  const data = [4, 3, 2, 2, 3, 4, 4];
  const max = 5;
  return (
    <svg viewBox="0 0 120 40" className="mt-1 h-10 w-full">
      <defs>
        <linearGradient id="ml" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.56 0.22 268)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="oklch(0.78 0.13 200)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline fill="none" stroke="url(#ring)" strokeWidth="2" strokeLinecap="round"
        points={data.map((v, i) => `${i * 20},${40 - (v / max) * 36}`).join(" ")} />
      <polygon fill="url(#ml)"
        points={`0,40 ${data.map((v, i) => `${i * 20},${40 - (v / max) * 36}`).join(" ")} 120,40`} />
    </svg>
  );
}

function Problem() {
  const stats = [
    { num: "6.2%", label: "Depression among ages 15-24", source: "Riskesdas 2018", icon: Activity },
    { num: "2.0%", label: "Highest depression prevalence in ages 15-24", source: "SKI 2023", icon: HeartPulse },
    { num: "10.4%", label: "Young people with depression who accessed treatment", source: "Public health data", icon: LifeBuoy },
    { num: "720k+", label: "Global suicide deaths per year", source: "WHO", icon: ShieldCheck },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why MindMate Academy Matters</h2>
        <p className="mt-3 text-muted-foreground">Students often describe their condition as tired, stuck, overwhelmed, or overthinking. These words may hide early academic burnout signals.</p>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <GlassCard key={i} delay={i * 0.08}>
            <s.icon className="h-6 w-6 text-primary" />
            <div className="mt-4 text-4xl font-bold gradient-text">{s.num}</div>
            <div className="mt-2 text-sm font-medium">{s.label}</div>
            <div className="mt-1 text-xs text-muted-foreground">Source: {s.source}</div>
          </GlassCard>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-muted-foreground">
        MindMate Academy helps students reflect earlier through multimedia interaction, AI-guided journaling, and safe referral guidance.
      </p>
    </section>
  );
}

function Solution() {
  const steps = [
    { title: "Check In", desc: "Share how today feels academically.", icon: ClipboardCheck },
    { title: "Reflect with AI", desc: "Talk to Mindy about pressure and progress.", icon: MessageCircleHeart },
    { title: "Learn with Multimedia", desc: "Bite-sized animations, audio and video.", icon: BookOpen },
    { title: "Get Support Guidance", desc: "Find safe people and services early.", icon: LifeBuoy },
  ];
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">From Academic Pressure to Early Awareness</h2>
        <p className="mt-3 text-muted-foreground">A simple four-step flow designed around how real students experience overwhelm.</p>
      </div>
      <div className="mt-14 grid gap-4 lg:grid-cols-4">
        {steps.map((s, i) => (
          <GlassCard key={i} delay={i * 0.1} className="relative">
            <div className="absolute right-5 top-5 text-xs font-mono text-muted-foreground">0{i + 1}</div>
            <div className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-md" style={{ background: "var(--gradient-card)" }}>
              <s.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            {i < steps.length - 1 && (
              <ChevronRight className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-primary lg:block" />
            )}
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { title: "Daily Academic Check-In", desc: "Short reflective form on mood, sleep, energy, and deadlines.", icon: ClipboardCheck },
    { title: "AI Academic Companion", desc: "Mindy guides reflection, task splitting, and breathing.", icon: MessageCircleHeart },
    { title: "Micro Learning Module", desc: "2-5 minute lessons through animation, audio and video.", icon: BookOpen },
    { title: "Scenario-Based Quiz", desc: "Practice healthier decisions in real student scenarios.", icon: Sparkles },
    { title: "Mood Tracker", desc: "Visualize weekly trends in mood, sleep and pressure.", icon: LineChart },
    { title: "Gamification & Help Referral", desc: "Earn supportive badges and find safe people fast.", icon: Trophy },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything a student needs to reflect early</h2>
        <p className="mt-3 text-muted-foreground">Six interconnected modules that turn academic pressure into early awareness.</p>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <GlassCard key={i} delay={i * 0.06}>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md" style={{ background: "var(--gradient-card)" }}>
              <f.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            <div className="mt-4 h-20 rounded-xl" style={{ background: "var(--gradient-soft)" }} />
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function Multimedia() {
  const items = [
    { label: "Text Education", icon: Book },
    { label: "2D Animation", icon: Sparkles },
    { label: "Audio Breathing", icon: Music },
    { label: "Video Learning", icon: Video },
    { label: "Interactive Quiz", icon: BadgeCheck },
    { label: "Data Visualization", icon: BarChart3 },
    { label: "AI Chat Simulation", icon: MessageCircleHeart },
    { label: "Badges & Progress", icon: Trophy },
  ];
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="absolute inset-0 -z-10 grid-pattern opacity-30" />
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Designed as a Multimedia Information System</h2>
        <p className="mt-3 text-muted-foreground">Multiple media types reinforce each other to make reflection accessible and memorable.</p>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {items.map((it, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="glass flex items-center gap-3 rounded-2xl p-4">
            <div className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: "var(--gradient-lavender)" }}>
              <it.icon className="h-5 w-5" />
            </div>
            <div className="text-sm font-medium">{it.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Safety() {
  const items = [
    { title: "No medical diagnosis", desc: "We don't label or assess mental health conditions.", icon: ShieldCheck },
    { title: "Not a replacement for psychologists", desc: "We complement professional care, never replace it.", icon: HeartPulse },
    { title: "Referral-first when risk rises", desc: "We point students to safe human support early.", icon: LifeBuoy },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Supportive, Not Diagnostic</h2>
        <p className="mt-3 text-muted-foreground">Ethical boundaries built into every interaction.</p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map((s, i) => (
          <GlassCard key={i} delay={i * 0.08}>
            <s.icon className="h-7 w-7 text-primary" />
            <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl p-10 text-center text-white shadow-[var(--shadow-glow)] sm:p-16" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Start with one simple check-in.</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">It takes less than two minutes, and may reveal more than you expect.</p>
          <Button asChild size="lg" className="mt-8 rounded-full bg-white px-8 text-foreground hover:bg-white/90">
            <Link to="/dashboard">Open MindMate Dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row lg:px-8">
        <Logo />
        <p>MindMate Academy | Multimedia Information System Project</p>
      </div>
    </footer>
  );
}
