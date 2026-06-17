import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/mindmate/Logo";
import { Mindy } from "@/components/mindmate/Mindy";
import { ParticleField } from "@/components/mindmate/ParticleField";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Sign in — MindMate Academy" },
      { name: "description", content: "Sign in with Google to access your MindMate Academy companion, learning modules, and personalized wellness tracking." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if demo user exists
    const demoUser = typeof window !== "undefined" ? localStorage.getItem("demo_user") : null;
    if (demoUser) {
      navigate({ to: "/dashboard" });
      return;
    }

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) navigate({ to: "/dashboard" });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) navigate({ to: "/dashboard" });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  async function signInGoogle() {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin + "/dashboard",
        },
      });
      if (error) {
        toast.error("Couldn't sign in with Google. Please try again.");
        setLoading(false);
        return;
      }
    } catch (e) {
      toast.error("Couldn't sign in. Please try again.");
      setLoading(false);
    }
  }

  async function signInDemo() {
    setLoading(true);
    // Simulate short network delay for realistic experience
    await new Promise((resolve) => setTimeout(resolve, 600));
    
    const mockUser = {
      id: "demo-student-123",
      email: "demo.student@mindmate.edu",
      user_metadata: {
        full_name: "Demo Student",
        name: "Demo Student",
      },
    };
    
    localStorage.setItem("demo_user", JSON.stringify(mockUser));
    toast.success("Successfully logged in with Demo Mode!");
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <ParticleField />
      <div className="absolute inset-0 -z-10 opacity-60" style={{ background: "var(--gradient-aurora)" }} />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8">
        <div className="flex items-center justify-between">
          <Logo />
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center py-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid w-full max-w-5xl gap-10 lg:grid-cols-2 lg:items-center"
          >
            <div className="hidden lg:block">
              <div className="relative">
                <Mindy size={260} variant="wave" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight">
                Your AI companion for academic wellbeing.
              </h2>
              <p className="mt-3 text-muted-foreground">
                Sign in to unlock daily check-ins, mood tracking, guided learning videos, scenario quizzes, and your personal Mindy companion.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Personalized burnout insights</li>
                <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Save progress across devices</li>
                <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Watch full learning videos with your YouTube account</li>
              </ul>
            </div>

            <div className="glass rounded-3xl border border-border/60 p-8 shadow-2xl">
              <div className="mb-6 flex items-center gap-3 lg:hidden">
                <Mindy size={72} variant="wave" />
                <div>
                  <h2 className="font-display text-xl font-bold">Welcome to MindMate</h2>
                  <p className="text-xs text-muted-foreground">Sign in to get started</p>
                </div>
              </div>
              <h1 className="font-display text-2xl font-bold tracking-tight">Sign in to continue</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Use your Google account so videos, check-ins, and progress sync to you.
              </p>

              <Button
                onClick={signInGoogle}
                disabled={loading}
                size="lg"
                className="mt-6 w-full gap-3 bg-white text-slate-900 hover:bg-white/90 cursor-pointer"
              >
                <GoogleIcon />
                {loading ? "Signing in…" : "Continue with Google"}
              </Button>

              <div className="relative mt-6 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border/60" />
                </div>
                <span className="relative bg-background px-3 text-xs uppercase tracking-wider text-muted-foreground">
                  or test locally
                </span>
              </div>

              <Button
                onClick={signInDemo}
                disabled={loading}
                variant="outline"
                size="lg"
                className="mt-4 w-full gap-2 border-primary/45 hover:bg-primary/5 hover:text-primary transition-all duration-300 cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-primary" />
                Continue in Demo Mode
              </Button>

              <div className="mt-6 flex items-start gap-2 rounded-xl border border-border/60 bg-muted/30 p-3 text-xs text-muted-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p>
                  MindMate Academy is an educational wellbeing companion and not a substitute for professional mental health care. By continuing, you agree to use it responsibly.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5 17.7 35.5 12.5 30.3 12.5 24S17.7 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.9 6.4 29.2 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5c10.8 0 19.5-8.7 19.5-19.5 0-1.2-.1-2.3-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 18.9 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.9 6.4 29.2 4.5 24 4.5 16.3 4.5 9.6 8.8 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 43.5c5.1 0 9.7-1.9 13.2-5.1l-6.1-5c-2 1.5-4.5 2.4-7.1 2.4-5.3 0-9.7-3.1-11.3-7.6l-6.5 5C9.5 39.1 16.2 43.5 24 43.5z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.2 5.5l6.1 5c-.4.4 6.8-5 6.8-14.5 0-1.2-.1-2.3-.4-3.5z"/>
    </svg>
  );
}