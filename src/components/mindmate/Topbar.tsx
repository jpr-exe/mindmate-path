import { Bell } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  const date = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  return (
    <header className="sticky top-0 z-30 border-b border-border/50 glass">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 lg:px-8">
        <div className="min-w-0 pl-12 lg:pl-0">
          <h1 className="truncate text-lg font-bold tracking-tight sm:text-xl">{title}</h1>
          {subtitle && <p className="truncate text-xs text-muted-foreground sm:text-sm">{subtitle}</p>}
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