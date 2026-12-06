"use client";

import React from "react";
import { motion } from "framer-motion";

interface HexagonLatticeProps {
  className?: string;
  duration?: number;
  reverse?: boolean;
}

export const HexagonLattice: React.FC<HexagonLatticeProps> = ({
  className = "",
  duration = 90,
  reverse = false,
}) => {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      fill="none"
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
      className={`pointer-events-none ${className}`}
    >
      <polygon
        points="120,16 210,68 210,172 120,224 30,172 30,68"
        stroke="#FF4B33"
        strokeWidth="1.2"
      />
      <polygon
        points="120,46 184,83 184,157 120,194 56,157 56,83"
        stroke="#ffffff"
        strokeWidth="0.8"
        strokeDasharray="4 6"
      />
      <circle cx="120" cy="16" r="3" fill="#FF4B33" />
      <circle cx="210" cy="68" r="3" fill="#FF4B33" />
      <circle cx="210" cy="172" r="3" fill="#FF4B33" />
      <circle cx="120" cy="224" r="3" fill="#FF4B33" />
      <circle cx="30" cy="172" r="3" fill="#FF4B33" />
      <circle cx="30" cy="68" r="3" fill="#FF4B33" />
    </motion.svg>
  );
};
