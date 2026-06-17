import { Bell, LogOut, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { ThemeToggle } from "./ThemeToggle";
import { MindyIcon } from "./MindyIcon";
import { routeMascot } from "@/lib/mindmate-data";
import type { MindyVariant } from "./Mindy";
import { useSpeech } from "@/hooks/use-speech";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function Topbar({ title, subtitle, mascot }: { title: string; subtitle?: string; mascot?: MindyVariant }) {
  const date = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const variant: MindyVariant = mascot ?? routeMascot[pathname] ?? "default";
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; avatar?: string; initial: string } | null>(null);

  const { speak, cancel } = useSpeech();
  const [talkBackActive, setTalkBackActive] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("mm.talkback.active") === "true";
  });

  const isTTSAllowed = pathname === "/companion" || pathname === "/learning";
  const isHoverTTSAllowed = pathname === "/learning";

  useEffect(() => {
    // Check if we are running in local demo bypass mode
    if (typeof window !== "undefined") {
      const demoUserStr = localStorage.getItem("demo_user");
      if (demoUserStr) {
        try {
          const u = JSON.parse(demoUserStr);
          const name = (u.user_metadata?.full_name as string) || (u.user_metadata?.name as string) || u.email || "Friend";
          setUser({
            name,
            avatar: (u.user_metadata?.avatar_url as string) || (u.user_metadata?.picture as string),
            initial: name.charAt(0).toUpperCase(),
          });
          return;
        } catch (e) {
          localStorage.removeItem("demo_user");
        }
      }
    }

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

  // Set up global hover reader for TalkBack mode
  useEffect(() => {
    if (!talkBackActive || !isHoverTTSAllowed) return;

    let hoverTimeout: NodeJS.Timeout | null = null;
    let lastElement: HTMLElement | null = null;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Skip reading if pointing inside navigation menus, toggles, signout, etc.
      if (
        target.closest(".no-talkback") ||
        target.closest("button[title*='TalkBack']") ||
        target.closest("button[title*='Sign out']")
      ) {
        return;
      }

      // Detect closest textual element
      const textElement = target.closest("p, h1, h2, h3, h4, h5, h6, li, button, span, label, div.text-xs, div.text-sm") as HTMLElement;
      
      if (textElement) {
        // Prevent re-triggering speech repeatedly on micro-movements within the same element
        if (textElement === lastElement) return;
        lastElement = textElement;

        // Clear any pending speak timeout
        if (hoverTimeout) clearTimeout(hoverTimeout);

        // Debounce speech by 250ms so rapid swiping doesn't stutter/overlap
        hoverTimeout = setTimeout(() => {
          const text = textElement.textContent || "";
          if (text.trim().length > 0) {
            const cleanText = text.trim().slice(0, 300);
            speak(cleanText);
          }
        }, 250);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const textElement = target.closest("p, h1, h2, h3, h4, h5, h6, li, button, span, label, div.text-xs, div.text-sm") as HTMLElement;

      if (textElement && textElement === lastElement) {
        // Cancel pending speech if they move cursor away before debounce finishes
        if (hoverTimeout) {
          clearTimeout(hoverTimeout);
          hoverTimeout = null;
        }
        lastElement = null;
      }
    };

    document.addEventListener("mouseover", handleMouseOver, true);
    document.addEventListener("mouseout", handleMouseOut, true);
    
    return () => {
      document.removeEventListener("mouseover", handleMouseOver, true);
      document.removeEventListener("mouseout", handleMouseOut, true);
      if (hoverTimeout) clearTimeout(hoverTimeout);
    };
  }, [talkBackActive, isHoverTTSAllowed, speak]);

  const toggleTalkBack = () => {
    const nextVal = !talkBackActive;
    setTalkBackActive(nextVal);
    if (typeof window !== "undefined") {
      localStorage.setItem("mm.talkback.active", String(nextVal));
      window.dispatchEvent(new CustomEvent("mm:storage", { detail: { key: "mm.talkback.active" } }));
    }
    
    if (nextVal) {
      toast.success("TalkBack Mode Enabled!", {
        description: pathname === "/companion" ? "Mindy will now read her messages out loud." : "Hover over any text to read it.",
      });
      speak(pathname === "/companion" ? "TalkBack active. Mindy will read." : "TalkBack active. Hover over text to read.");
    } else {
      cancel();
      toast.info("TalkBack Mode Disabled");
    }
  };

  async function handleSignOut() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("demo_user");
    }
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
          
          {isTTSAllowed && (
            <button
              onClick={toggleTalkBack}
              title={talkBackActive ? "Disable TalkBack Accessibility" : "Enable TalkBack Accessibility"}
              className={cn(
                "grid h-9 w-9 place-items-center rounded-full border transition-all duration-300 cursor-pointer",
                talkBackActive
                  ? "bg-primary/20 border-primary text-primary shadow-[var(--shadow-glow)]"
                  : "border-border/60 hover:bg-accent/40 text-foreground"
              )}
            >
              {talkBackActive ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
          )}

          <button className="grid h-9 w-9 place-items-center rounded-full border border-border/60 hover:bg-accent/40"><Bell className="h-4 w-4" /></button>
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} title={user.name} className="h-9 w-9 rounded-full border border-border/60 object-cover shadow-md" referrerPolicy="no-referrer" />
          ) : (
            <div className="grid h-9 w-9 place-items-center rounded-full text-sm font-bold text-white shadow-md" title={user?.name ?? "Guest"} style={{ background: "var(--gradient-lavender)" }}>{user?.initial ?? "S"}</div>
          )}
          <button
            onClick={handleSignOut}
            title="Sign out"
            className="grid h-9 w-9 place-items-center rounded-full border border-border/60 hover:bg-accent/40 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}