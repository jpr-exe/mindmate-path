import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import mascot from "@/assets/mindy-mascot.png";
import meditate from "@/assets/mindy-meditate.png";
import wave from "@/assets/mindy-wave.png";

const variants = { default: mascot, meditate, wave } as const;
export type MindyVariant = keyof typeof variants;

export function Mindy({ size = 160, variant = "default", interactive = true }: { size?: number; variant?: MindyVariant; interactive?: boolean }) {
  const src = variants[variant];
  return (
    <motion.div
      className="relative grid place-items-center"
      style={{ width: size, height: size }}
      whileHover={interactive ? { scale: 1.05 } : undefined}
      whileTap={interactive ? { scale: 0.95, rotate: -5 } : undefined}
    >
      <motion.div
        className="absolute inset-2 rounded-full blur-3xl opacity-60"
        style={{ background: "var(--gradient-card)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.45, 0.85, 0.45] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={src}
        alt="Mindy, the MindMate Academy mascot"
        width={size}
        height={size}
        loading="lazy"
        className="relative z-10 select-none drop-shadow-[0_12px_30px_rgba(99,102,241,0.35)]"
        style={{ width: size, height: size }}
        animate={{ y: [0, -8, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        draggable={false}
      />
      <Sparkles className="absolute right-1 top-2 z-20 h-5 w-5 text-[color:var(--brand-yellow)] animate-pulse-glow" />
      <Sparkles className="absolute bottom-3 left-1 z-20 h-4 w-4 text-[color:var(--brand-cyan)] animate-pulse-glow" />
    </motion.div>
  );
}