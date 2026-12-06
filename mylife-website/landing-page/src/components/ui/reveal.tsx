"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";

import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  once?: boolean;
  amount?: number;
  className?: string;
}

export function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  once = true,
  amount = 0.2,
  className,
}: RevealProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once,
        amount,
      }}
      transition={{
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
