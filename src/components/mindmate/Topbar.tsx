import { Bell, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { ThemeToggle } from "./ThemeToggle";
import { MindyIcon } from "./MindyIcon";
import { routeMascot } from "@/lib/mindmate-data";
import type { MindyVariant } from "./Mindy";

export function Topbar({ title, subtitle, mascot }: { title: string; subtitle?: string; mascot?: MindyVariant }) {
  const date = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const variant: MindyVariant = mascot ?? routeMascot[pathname] ?? "default";
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; avatar?: string; initial: string } | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const u = data.user;
      if (!u) return;
      const name = (u.user_metadata?.full_name as string) || (u.user_metadata?.name as string) || u.email || "Friend";
      setUser({
        name,
        avatar: (u.user_metadata?.avatar_url as string) || (u.user_metadata?.picture as string),
        initial: name.charAt(0).toUpperCase(),
      });
    });
  }, []);

  async function handleSignOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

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
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} title={user.name} className="h-9 w-9 rounded-full border border-border/60 object-cover shadow-md" referrerPolicy="no-referrer" />
          ) : (
            <div className="grid h-9 w-9 place-items-center rounded-full text-sm font-bold text-white shadow-md" title={user?.name ?? "Guest"} style={{ background: "var(--gradient-lavender)" }}>{user?.initial ?? "S"}</div>
          )}
          <button
            onClick={handleSignOut}
            title="Sign out"
            className="grid h-9 w-9 place-items-center rounded-full border border-border/60 hover:bg-accent/40"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}