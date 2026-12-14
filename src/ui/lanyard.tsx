"use client";

import { useEffect, type KeyboardEvent, type ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { Strap } from "./strap";

const swing = { type: "spring", stiffness: 90, damping: 5 } as const; // low damping: settles in about a second

type Props = { label: string; length?: number; children: ReactNode };

/**
 * The signature moment (DESIGN §7): the card drops in, swings, and can be dragged or nudged with the
 * arrow keys. Still when the user prefers reduced motion. Screen readers get `label`, not the artwork.
 */
export function Lanyard({ label, length, children }: Props) {
  const reduce = useReducedMotion();
  const rotate = useMotionValue(reduce ? 0 : 10);

  useEffect(() => {
    if (reduce) return rotate.set(0);
    const controls = animate(rotate, 0, swing);
    return () => controls.stop();
  }, [reduce, rotate]);

  const nudge = (event: KeyboardEvent) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction || reduce) return;
    event.preventDefault();
    animate(rotate, 0, { ...swing, velocity: direction * 140 });
  };

  return (
    <motion.div
      role="img"
      aria-label={label}
      tabIndex={0}
      onKeyDown={nudge}
      initial={reduce ? false : { y: -24 }}
      animate={{ y: 0 }}
      transition={swing}
      onPan={reduce ? undefined : (_, info) => rotate.set(Math.max(-35, Math.min(35, info.offset.x / 5)))}
      onPanEnd={reduce ? undefined : () => animate(rotate, 0, swing)}
      style={{ rotate, transformOrigin: "50% 0", touchAction: "pan-y" }}
      className="cursor-grab select-none rounded-card active:cursor-grabbing"
    >
      <div aria-hidden>
        <Strap length={length}>{children}</Strap>
      </div>
    </motion.div>
  );
}
