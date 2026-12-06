"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HexagonLattice } from "@/components/ui/HexagonLattice";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const NODES = [
  { index: "01", name: "Gravitas", role: "Events & Communities", href: "https://gravitas.grafene.in" },
  { index: "02", name: "Teamlane", role: "Team Operations", href: "https://teamlane.grafene.in" },
  { index: "03", name: "Grafene ID", role: "Unified Auth", href: "/auth/signin?callbackUrl=%2Fprofile", internal: true },
];

const TARGET_WORD = "Grafene";
const SCRAMBLE_CHARS = "01#/<>X";

export const Hero: React.FC = () => {
  const [displayWord, setDisplayWord] = useState(TARGET_WORD);
  const scrambleTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const triggerScramble = () => {
    if (scrambleTimer.current) clearInterval(scrambleTimer.current);
    let iteration = 0;
    scrambleTimer.current = setInterval(() => {
      setDisplayWord(
        TARGET_WORD.split("")
          .map((char, index) =>
            index < iteration
              ? char
              : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          )
          .join("")
      );
      iteration += 0.45;
      if (iteration >= TARGET_WORD.length) {
        if (scrambleTimer.current) clearInterval(scrambleTimer.current);
        setDisplayWord(TARGET_WORD);
      }
    }, 32);
  };
  return (
    <section className="relative min-h-[94vh] flex flex-col justify-between overflow-hidden bg-[#09090b] pt-28 pb-10">
      {/* Architectural Grid */}
      <div className="bg-grafene-grid pointer-events-none absolute inset-0 opacity-50" />

      {/* Radial Coral Spotlight */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.07, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4B33]/12 blur-[140px]"
      />

      {/* Subtle Rotating Hexagonal Lattice Accent (Top Right) */}
      <HexagonLattice className="absolute -right-24 top-16 h-[420px] w-[420px] opacity-[0.14] sm:opacity-[0.22]" />

      {/* Top Editorial Metadata Bar */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex items-center justify-between text-xs font-display tracking-widest text-zinc-500 uppercase"
        >
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4B33] animate-pulse" />
            GRAFENE.IN
          </span>
          <span className="hidden sm:inline">SOFTWARE ECOSYSTEM // PRODUCT STUDIO</span>
          <span>SYS: ONLINE</span>
        </motion.div>
      </div>

      {/* Centerpiece */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 my-auto py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start"
        >
          <motion.h1
            variants={itemVariants}
            onMouseEnter={triggerScramble}
            className="font-display text-[5.25rem] sm:text-[8.5rem] lg:text-[11rem] leading-[0.82] tracking-tight select-none cursor-default"
          >
            <span className="text-white">&lt;</span>
            <span className="text-[#FF4B33]">/</span>
            <span className="text-white">{displayWord}</span>
            <span className="text-white">&gt;</span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between w-full"
          >
            <div className="space-y-3 max-w-xl">
              <div className="h-[2px] w-12 bg-[#FF4B33]" />
              <p className="text-xl sm:text-3xl font-semibold tracking-tight text-zinc-100 leading-snug">
                Strong bonds.{" "}
                <span className="text-zinc-400 font-normal">
                  Connected software built to scale.
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a href="#ecosystem">
                <Button variant="primary" size="lg">
                  Explore
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </a>
              <a href="/auth/signin?callbackUrl=%2Fprofile">
                <Button variant="outline" size="lg">
                  Grafene ID
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Interactive Ecosystem Strip */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35, ease: EASE }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-zinc-800/70 pt-6"
        >
          {NODES.map((node) => (
            <a
              key={node.index}
              href={node.href}
              target={node.internal ? undefined : "_blank"}
              rel={node.internal ? undefined : "noopener noreferrer"}
              className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 transition-all duration-200 hover:border-zinc-800 hover:bg-[#121215]/70"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-base text-[#FF4B33]">
                  {node.index}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#FF4B33] transition-colors">
                    {node.name}
                  </p>
                  <p className="text-xs text-zinc-500">{node.role}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF4B33]" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
