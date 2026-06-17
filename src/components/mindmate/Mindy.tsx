import { motion } from "framer-motion";
import { GraduationCap, Sparkles } from "lucide-react";

export function Mindy({ size = 160 }: { size?: number }) {
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <motion.div
        className="absolute inset-0 rounded-full blur-2xl opacity-60"
        style={{ background: "var(--gradient-card)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="relative grid place-items-center rounded-full shadow-[var(--shadow-glow)]"
        style={{ width: size * 0.78, height: size * 0.78, background: "var(--gradient-lavender)" }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative">
          <div className="flex gap-3">
            <span className="block h-3 w-3 rounded-full bg-white" />
            <span className="block h-3 w-3 rounded-full bg-white" />
          </div>
          <div className="mx-auto mt-2 h-2 w-6 rounded-full border-b-2 border-white" />
        </div>
        <div className="absolute -top-3 grid h-7 w-12 place-items-center rounded-sm bg-[color:var(--indigo-deep)]">
          <GraduationCap className="h-4 w-4 text-white" />
        </div>
      </motion.div>
      <Sparkles className="absolute right-2 top-2 h-5 w-5 text-[color:var(--brand-yellow)] animate-pulse-glow" />
      <Sparkles className="absolute bottom-3 left-2 h-4 w-4 text-[color:var(--brand-cyan)] animate-pulse-glow" />
    </div>
  );
}