"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GrafeneLogo } from "@/components/ui/GrafeneLogo";

const LOGO_WIDTH = 176;
const LOGO_HEIGHT = 56;
const EASE = [0.22, 1, 0.36, 1] as const;

interface LogoTarget {
  x: number;
  y: number;
  scale: number;
}

interface LogoIntroProps {
  onComplete: () => void;
}

export const LogoIntro: React.FC<LogoIntroProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [target, setTarget] = useState<LogoTarget | null>(null);
  const [exiting, setExiting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const completeIntro = useCallback(() => {
    setExiting(true);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion === null) return;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      const logo = document.querySelector<SVGSVGElement>("[data-grafene-logo]");
      if (!logo) {
        console.error("Grafene logo intro could not find the navbar logo target.");
        completeIntro();
        return;
      }

      const rect = logo.getBoundingClientRect();
      setTarget({
        x: rect.left + rect.width / 2 - window.innerWidth / 2,
        y: rect.top + rect.height / 2 - window.innerHeight / 2,
        scale: rect.width / LOGO_WIDTH,
      });
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [completeIntro, onComplete, prefersReducedMotion]);

  if (dismissed || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      onAnimationComplete={() => {
        if (exiting) setDismissed(true);
      }}
      className="fixed inset-0 z-[100] pointer-events-none bg-[#09090b]"
    >
      <motion.div
        initial={{ x: 0, y: 0, scale: 1.65 }}
        animate={
          target
            ? { x: target.x, y: target.y, scale: target.scale }
            : undefined
        }
        transition={{ duration: 0.95, ease: EASE }}
        onAnimationComplete={() => {
          if (target) completeIntro();
        }}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: LOGO_WIDTH,
          height: LOGO_HEIGHT,
          marginLeft: -LOGO_WIDTH / 2,
          marginTop: -LOGO_HEIGHT / 2,
          transformOrigin: "center",
        }}
      >
        <GrafeneLogo size="lg" animateOnMount />
      </motion.div>
    </motion.div>
  );
};
