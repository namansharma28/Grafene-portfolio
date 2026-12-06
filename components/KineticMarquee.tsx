"use client";

import React from "react";
import { motion } from "framer-motion";

const ITEMS = [
  "GRAVITAS",
  "TEAMLANE",
  "GRAFENE AUTH",
  "STRONG BONDS",
  "SCALABLE SOFTWARE",
  "*.GRAFENE.IN",
];

export const KineticMarquee: React.FC = () => {
  return (
    <div className="relative overflow-hidden border-y border-zinc-800/70 bg-[#09090b] py-4 select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#09090b] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#09090b] to-transparent" />

      <motion.div
        className="flex w-max items-center gap-10"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span className="font-display text-xl tracking-[0.2em] text-zinc-400 transition-colors hover:text-white">
              {label}
            </span>
            <span className="font-display text-lg text-[#FF4B33]">{"//"}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
