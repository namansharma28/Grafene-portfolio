"use client";

import React, { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export const AmbientEffects: React.FC = () => {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const smoothX = useSpring(mouseX, { stiffness: 250, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 250, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const spotlight = useMotionTemplate`radial-gradient(540px circle at ${smoothX}px ${smoothY}px, rgba(255, 75, 51, 0.095), transparent 70%)`;

  return (
    <motion.div
      aria-hidden="true"
      style={{ background: spotlight }}
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
    />
  );
};
