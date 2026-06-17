import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { mindySrc, type MindyVariant } from "./Mindy";
import { cn } from "@/lib/utils";

/**
 * Compact, button-friendly Mindy sprite for chips, cards, and route headers.
 * No aura — just the bouncy hover/tap animation.
 */
export function MindyIcon({
  variant = "default",
  hoverVariant = "cheer",
  tapVariant = "focus",
  size = 36,
  className,
  bounce = true,
}: {
  variant?: MindyVariant;
  hoverVariant?: MindyVariant;
  tapVariant?: MindyVariant;
  size?: number;
  className?: string;
  bounce?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const reduceMotion = useReducedMotion();
  const activeVariant = pressed ? tapVariant : hovered ? hoverVariant : variant;

  return (
    <motion.span
      aria-hidden
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => { setHovered(false); setPressed(false); }}
      onTapStart={() => setPressed(true)}
      onTap={() => setPressed(false)}
      onTapCancel={() => setPressed(false)}
      animate={reduceMotion || !bounce ? { y: 0 } : { y: [0, -3, 0] }}
      whileHover={reduceMotion ? undefined : { scale: 1.12, rotate: -4 }}
      whileTap={reduceMotion ? undefined : { scale: 0.9, rotate: 7 }}
      transition={bounce ? { duration: 3, repeat: Infinity, ease: "easeInOut" } : { type: "spring", stiffness: 420, damping: 22 }}
      style={{ width: size, height: size }}
      className={cn("relative inline-grid shrink-0 place-items-center select-none", className)}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.img
          key={activeVariant}
          src={mindySrc(activeVariant)}
          alt=""
          draggable={false}
          width={size}
          height={size}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82, rotate: -10, filter: "blur(3px)" }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.08, rotate: 10, filter: "blur(3px)" }}
          transition={{ duration: 0.26, ease: "easeOut" }}
          style={{ width: size, height: size }}
          className="absolute inset-0 select-none drop-shadow-[0_4px_10px_rgba(99,102,241,0.35)]"
        />
      </AnimatePresence>
    </motion.span>
  );
}