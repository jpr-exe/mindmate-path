import { motion } from "framer-motion";
import { mindySrc, type MindyVariant } from "./Mindy";
import { cn } from "@/lib/utils";

/**
 * Compact, button-friendly Mindy sprite for chips, cards, and route headers.
 * No aura — just the bouncy hover/tap animation.
 */
export function MindyIcon({
  variant = "default",
  size = 36,
  className,
  bounce = true,
}: {
  variant?: MindyVariant;
  size?: number;
  className?: string;
  bounce?: boolean;
}) {
  return (
    <motion.img
      src={mindySrc(variant)}
      alt=""
      aria-hidden
      draggable={false}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={cn("select-none drop-shadow-[0_4px_10px_rgba(99,102,241,0.35)]", className)}
      whileHover={{ scale: 1.15, rotate: -6 }}
      whileTap={{ scale: 0.9, rotate: 8 }}
      animate={bounce ? { y: [0, -3, 0] } : undefined}
      transition={bounce ? { duration: 3, repeat: Infinity, ease: "easeInOut" } : { type: "spring", stiffness: 400 }}
    />
  );
}