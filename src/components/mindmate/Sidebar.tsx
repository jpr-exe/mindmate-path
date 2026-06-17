import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  LayoutDashboard, ClipboardCheck, MessageCircleHeart, BookOpen, Sparkles,
  LineChart, Trophy, LifeBuoy, GraduationCap, Menu, X,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { Mindy } from "./Mindy";
import { MindyIcon } from "./MindyIcon";
import { routeMascot } from "@/lib/mindmate-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const items = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/check-in", label: "Daily Check-In", icon: ClipboardCheck },
  { to: "/companion", label: "AI Companion", icon: MessageCircleHeart },
  { to: "/learning", label: "Micro Learning", icon: BookOpen },
  { to: "/quiz", label: "Scenario Quiz", icon: Sparkles },
  { to: "/tracker", label: "Mood Tracker", icon: LineChart },
  { to: "/achievements", label: "Achievements", icon: Trophy },
  { to: "/help", label: "Help Referral", icon: LifeBuoy },
  { to: "/about", label: "Academic Context", icon: GraduationCap },
] as const;

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const content = (
    <nav className="flex h-full flex-col gap-1 p-4">
      <div className="mb-4 px-2"><Logo /></div>
      <div className="flex-1 space-y-1">
        {items.map((it) => {
          const active = pathname === it.to;
          const Icon = it.icon;
          const mascotVariant = routeMascot[it.to] ?? "default";
          return (
            <motion.div key={it.to} whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}>
              <Link
                to={it.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "text-primary-foreground shadow-[var(--shadow-glow)]"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground",
                )}
                style={active ? { background: "var(--gradient-card)" } : undefined}
              >
                <span className="relative grid h-5 w-5 shrink-0 place-items-center">
                  <motion.span animate={{ opacity: active ? 0 : 1, scale: active ? 0.6 : 1 }} transition={{ duration: 0.2 }}>
                    <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                  </motion.span>
                  <motion.span animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.6 }} transition={{ duration: 0.24 }} className="absolute inset-0 grid place-items-center">
                    <MindyIcon variant={mascotVariant} hoverVariant="cheer" tapVariant="focus" size={24} bounce={false} className="drop-shadow-none" />
                  </motion.span>
                </span>
                <span className="truncate">{it.label}</span>
                {active && (
                  <motion.span layoutId="active-dot" className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </Link>
            </motion.div>
          );
        })}
      </div>
      <motion.div whileHover={{ scale: 1.02 }} className="rounded-2xl p-4 text-xs" style={{ background: "var(--gradient-soft)" }}>
        <div className="flex items-center gap-3">
          <Mindy size={48} variant="meditate" />
          <div>
            <p className="font-semibold text-foreground">Safety reminder</p>
            <p className="mt-0.5 text-muted-foreground">MindMate doesn't diagnose. For crisis, contact emergency services.</p>
          </div>
        </div>
      </motion.div>
    </nav>
  );

  return (
    <>
      <div className="fixed left-3 top-3 z-50 lg:hidden">
        <Button variant="outline" size="icon" className="glass rounded-xl" onClick={() => setOpen(true)}>
          <Menu className="h-4 w-4" />
        </Button>
      </div>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-border/60 glass-strong lg:block">
        {content}
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 glass-strong shadow-2xl">
            <button className="absolute right-3 top-3" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
            {content}
          </aside>
        </div>
      )}
    </>
  );
}