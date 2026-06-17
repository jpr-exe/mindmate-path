import { Bell } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { ThemeToggle } from "./ThemeToggle";
import { MindyIcon } from "./MindyIcon";
import { routeMascot } from "@/lib/mindmate-data";
import type { MindyVariant } from "./Mindy";

export function Topbar({ title, subtitle, mascot }: { title: string; subtitle?: string; mascot?: MindyVariant }) {
  const date = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const variant: MindyVariant = mascot ?? routeMascot[pathname] ?? "default";
  return (
    <header className="sticky top-0 z-30 border-b border-border/50 glass">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 lg:px-8">
        <div className="flex min-w-0 items-center gap-3 pl-12 lg:pl-0">
          <div className="shrink-0">
            <MindyIcon variant={variant} hoverVariant="cheer" tapVariant="wave" size={44} />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold tracking-tight sm:text-xl">{title}</h1>
            {subtitle && <p className="truncate text-xs text-muted-foreground sm:text-sm">{subtitle}</p>}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden text-xs text-muted-foreground md:inline">{date}</span>
          <ThemeToggle />
          <button className="grid h-9 w-9 place-items-center rounded-full border border-border/60 hover:bg-accent/40"><Bell className="h-4 w-4" /></button>
          <div className="grid h-9 w-9 place-items-center rounded-full text-sm font-bold text-white shadow-md" style={{ background: "var(--gradient-lavender)" }}>S</div>
        </div>
      </div>
    </header>
  );
}