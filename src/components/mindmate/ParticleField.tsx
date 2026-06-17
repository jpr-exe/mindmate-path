import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * Soft animated particle field — pure CSS/SVG, no canvas.
 * Use as a decorative background layer.
 */
export function ParticleField({ count = 28, className = "" }: { count?: number; className?: string }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 6,
        delay: Math.random() * 6,
        duration: 6 + Math.random() * 8,
        hue: ["var(--brand-cyan)", "var(--brand-lavender)", "var(--brand-mint)", "var(--brand-yellow)"][i % 4],
      })),
    [count],
  );
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {items.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.hue as string,
            filter: "blur(0.5px)",
            opacity: 0.55,
          }}
          animate={{ y: [0, -28, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}