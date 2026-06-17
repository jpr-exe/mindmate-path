import { Brain } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-card)" }}>
        <Brain className="h-5 w-5" strokeWidth={2.4} />
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[color:var(--brand-yellow)] shadow-md" />
      </div>
      {showText && (
        <div className="leading-tight">
          <div className="font-[Space_Grotesk] text-base font-bold tracking-tight">MindMate</div>
          <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Academy</div>
        </div>
      )}
    </div>
  );
}