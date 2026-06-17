import { ReactNode, useEffect } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { handlePageLoadSound } from "@/lib/sound";

export function AppShell({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  useEffect(() => {
    handlePageLoadSound();
  }, [title]);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar title={title} subtitle={subtitle} />
        <motion.main
          key={title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex-1 p-4 pt-5 lg:p-8"
        >
          {children}
        </motion.main>
        <footer className="border-t border-border/40 px-4 py-4 text-center text-xs text-muted-foreground lg:px-8">
          MindMate Academy | Multimedia Information System Project
        </footer>
      </div>
    </div>
  );
}