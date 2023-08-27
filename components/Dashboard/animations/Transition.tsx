'use client';

import React, { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";

interface TransitionProps {
  mounted: boolean;
  entryTransition?:
    | "fade"
    | "scale"
    | "scale-y"
    | "scale-x"
    | "skew-up"
    | "skew-down"
    | "rotate-left"
    | "rotate-right"
    | "slide-down"
    | "slide-up"
    | "slide-left"
    | "slide-right"
    | "pop"
    | "pop-bottom-left"
    | "pop-bottom-right"
    | "pop-top-left"
    | "pop-top-right";
  exitTransition?:
    | "fade"
    | "scale"
    | "scale-y"
    | "scale-x"
    | "skew-up"
    | "skew-down"
    | "rotate-left"
    | "rotate-right"
    | "slide-down"
    | "slide-up"
    | "slide-left"
    | "slide-right"
    | "pop"
    | "pop-bottom-left"
    | "pop-bottom-right"
    | "pop-top-left"
    | "pop-top-right";
  duration?: number; // Duration in milliseconds
  children: React.ReactNode;
  exitDuration: number;
  exitDelay?: number;
  entryDelay?: number;
  forNotification?: boolean;
  className?: string;
}

const transitionVariants: { [key: string]: Variants } = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scale: {
    hidden: { scale: 0, opacity: 0 },
    visible: { scale: 1, opacity: 1 },
  },
  "scale-y": {
    hidden: { scaleY: 0, opacity: 0 },
    visible: { scaleY: 1, opacity: 1 },
  },
  "scale-x": {
    hidden: { scaleX: 0, opacity: 0 },
    visible: { scaleX: 1, opacity: 1 },
  },
  "skew-up": {
    hidden: { skewY: -10, opacity: 0 },
    visible: { skewY: 0, opacity: 1 },
  },
  "skew-down": {
    hidden: { skewY: 10, opacity: 0 },
    visible: { skewY: 0, opacity: 1 },
  },
  "rotate-left": {
    hidden: { rotate: -90, opacity: 0 },
    visible: { rotate: 0, opacity: 1 },
  },
  "rotate-right": {
    hidden: { rotate: 90, opacity: 0 },
    visible: { rotate: 0, opacity: 1 },
  },
  "slide-down": {
    hidden: { y: "-100%", opacity: 0 },
    visible: { y: 0, opacity: 1 },
  },
  "slide-up": {
    hidden: { y: "100%", opacity: 0 },
    visible: { y: 0, opacity: 1 },
  },
  "slide-left": {
    hidden: { x: "-100%", opacity: 0 },
    visible: { x: 0, opacity: 1 },
  },
  "slide-right": {
    hidden: { x: "100%", opacity: 0 },
    visible: { x: 0, opacity: 1 },
  },
  pop: {
    hidden: { scale: 0, opacity: 0 },
    visible: { scale: 1, opacity: 1 },
  },
  "pop-bottom-left": {
    hidden: { scale: 0, y: "100%", x: "-100%", opacity: 0 },
    visible: { scale: 1, y: 0, x: 0, opacity: 1 },
  },
  "pop-bottom-right": {
    hidden: { scale: 0, y: "100%", x: "100%", opacity: 0 },
    visible: { scale: 1, y: 0, x: 0, opacity: 1 },
  },
  "pop-top-left": {
    hidden: { scale: 0, y: "-100%", x: "-100%", opacity: 0 },
    visible: { scale: 1, y: 0, x: 0, opacity: 1 },
  },
  "pop-top-right": {
    hidden: { scale: 0, y: "-100%", x: "100%", opacity: 0 },
    visible: { scale: 1, y: 0, x: 0, opacity: 1 },
  },
};

const Transition: React.FC<TransitionProps> = ({
  mounted,
  entryTransition = 'fade', // Default transition
  exitTransition = 'fade', // Default transition
  duration = 500, // Default duration in milliseconds
  exitDuration = 500, // Default exit duration in milliseconds
  children,
  entryDelay = 0, // Entry delay in milliseconds
  exitDelay = 0, // Exit delay in milliseconds
  forNotification,
  className
}) => {
  const variants = transitionVariants[entryTransition];
  const exitVariants = transitionVariants[exitTransition];

  const [useMounted, setUseMounted] = useState<boolean>(mounted);

  const mountedDependency = useMounted === true;

  useEffect(() => {
    setTimeout(() => {
      setUseMounted(false);
    }, 8000);
  },[mountedDependency]);

  return (
    <>
      {forNotification ? (
        <div className={className}>
          {useMounted ? (
            <motion.div
              initial="hidden"
              animate={useMounted ? "visible" : "hidden"}
              exit="hidden" // Animate on exit
              variants={variants}
              transition={{
                duration: duration / 1000,
                delay: entryDelay / 1000,
                exit: {
                  duration: exitDuration / 1000,
                  delay: exitDelay / 1000,
                },
                exitBefore: exitDelay / 1000,
              }}
              className="w-full h-full"
            >
              {children}
            </motion.div>
          ) : null}
        </div>
      ) : (
        <div className={className}>
          {mounted ? (
            <motion.div
              initial="hidden"
              animate={mounted ? "visible" : "hidden"}
              exit="hidden" // Animate on exit
              variants={variants}
              transition={{
                duration: duration / 1000,
                delay: entryDelay / 1000,
                exit: {
                  duration: exitDuration / 1000,
                  delay: exitDelay / 1000,
                },
                exitBefore: exitDelay / 1000,
              }}
              className="w-full h-full"
            >
              {children}
            </motion.div>
          ) : null}
        </div>
      )}
    </>
  );
};

export default Transition;
