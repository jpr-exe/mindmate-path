import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { Mindy } from "@/components/mindmate/Mindy";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, ShieldAlert } from "lucide-react";
import { useSpeech } from "@/hooks/use-speech";

export const Route = createFileRoute("/_authenticated/companion")({
  head: () => ({ meta: [{ title: "AI Companion — MindMate Academy" }] }),
  component: Companion,
});

type Msg = { role: "mindy" | "user"; text: string };

const prompts = [
  "I feel stuck with assignments",
  "I keep overthinking my grades",
  "I feel tired but I don't know why",
  "Help me break a big task into small steps",
  "Guide me through a short breathing exercise",
  "When should I seek help?",
];

function reply(input: string): string {
  const t = input.toLowerCase();
  if (t.includes("stuck") || t.includes("assignment"))
    return "Let's reduce the pressure first. Write down the task, pick the smallest first step, and set a 10-minute timer. You don't need to finish everything now. You only need to begin safely.";
  if (t.includes("overthink") || t.includes("grade"))
    return "Grades can feel heavy when they become the only measure of progress. Let's separate what you can control today from what you can't. Start with one action you can complete in the next 20 minutes.";
  if (t.includes("help") || t.includes("seek"))
    return "If your stress feels intense, lasts for many days, affects sleep, appetite, safety, or daily function, it's a good idea to reach out to a counselor, trusted person, or professional support.";
  if (t.includes("tired"))
    return "Tiredness often hides emotional weight. Try one micro-recovery: drink water, stretch for 30 seconds, and breathe out longer than you breathe in. Notice what your body is asking for.";
  if (t.includes("break") || t.includes("task"))
    return "Pick the assignment. Name the smallest possible step (e.g. 'open the doc'). Do only that. Then choose the next 5-minute step. Momentum is built one tiny step at a time.";
  if (t.includes("breath"))
    return "Let's do a 2-minute box breath. Inhale 4 seconds · Hold 4 · Exhale 6 · Hold 2. Repeat 6 rounds. Soft shoulders, soft jaw. I'll wait with you.";
  return "Thank you for sharing. Want me to help you reflect, break a task into steps, or guide you through a short breathing exercise?";
}

function Companion() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "mindy", text: "Hi, I'm Mindy. I can help you reflect on academic pressure, break tasks into smaller steps, or guide you through a short calming activity. I won't diagnose you, but I can help you notice what you might need today." },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const { speak } = useSpeech();
  const [talkBackActive, setTalkBackActive] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("mm.talkback.active") === "true";
  });

  // Listen to custom event for talkback active state change
  useEffect(() => {
    const handleStorageChange = () => {
      const active = localStorage.getItem("mm.talkback.active") === "true";
      setTalkBackActive(active);
    };
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("mm:storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("mm:storage", handleStorageChange);
    };
  }, []);

  const lastReadIndexRef = useRef(-1);

  // Automatically read bot messages out loud when they appear
  useEffect(() => {
    if (!talkBackActive) return;

    const lastMsgIdx = messages.length - 1;
    if (lastMsgIdx > lastReadIndexRef.current) {
      const lastMsg = messages[lastMsgIdx];
      if (lastMsg && lastMsg.role === "mindy") {
        speak(lastMsg.text);
      }
      lastReadIndexRef.current = lastMsgIdx;
    }
  }, [messages, talkBackActive, speak]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages(m => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => setMessages(m => [...m, { role: "mindy", text: reply(text) }]), 700);
  };

  return (
    <AppShell title="AI Academic Companion" subtitle="Reflect with Mindy — your friendly, non-diagnostic study companion.">
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <GlassCard className="text-center">
          <div className="mx-auto"><Mindy size={180} /></div>
          <h3 className="mt-4 text-xl font-bold">Mindy</h3>
          <p className="text-xs text-muted-foreground">2D AI Academic Companion</p>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online for reflection support
          </div>
          <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-left text-xs text-amber-700 dark:text-amber-300">
            <div className="flex items-center gap-2 font-semibold"><ShieldAlert className="h-3.5 w-3.5" /> Safety note</div>
            <p className="mt-1 text-[11px]">MindMate does not provide diagnosis. If you feel unsafe or at risk of harming yourself, contact emergency services or a trusted person immediately.</p>
          </div>
        </GlassCard>

        <GlassCard className="flex h-[70vh] flex-col p-0">
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            <AnimatePresence initial={false}>
              {messages.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${m.role === "user" ? "rounded-br-sm text-primary-foreground" : "rounded-bl-sm bg-secondary text-secondary-foreground"}`} style={m.role === "user" ? { background: "var(--gradient-card)" } : undefined}>
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={endRef} />
          </div>
          <div className="border-t border-border/50 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {prompts.map(p => (
                <button key={p} onClick={() => send(p)} className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs hover:bg-accent/40">{p}</button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="grid grid-cols-[1fr_auto] gap-2">
              <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Share what's on your mind…" className="rounded-full" />
              <Button type="submit" size="icon" className="rounded-full" style={{ background: "var(--gradient-card)" }}><Send className="h-4 w-4" /></Button>
            </form>
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}