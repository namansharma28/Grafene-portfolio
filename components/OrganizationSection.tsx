"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HexagonLattice } from "@/components/ui/HexagonLattice";

const EASE = [0.22, 1, 0.36, 1] as const;

const MANIFESTO_POINTS = [
  {
    num: "01",
    title: "Strong Bonds, Resilient Systems",
    description:
      "Modeled after the hexagonal carbon lattice of graphene—every service reinforces the whole with high reliability and clean ergonomics.",
  },
  {
    num: "02",
    title: "Connected by Design",
    description:
      "No isolated silos. Every Grafene platform plugs into a shared identity and data fabric so teams move from events to execution effortlessly.",
  },
  {
    num: "03",
    title: "Scaling Into a Company",
    description:
      "Structured as a product-driven organization—shipping production SaaS platforms built for commercial scale and long-term growth.",
  },
];

const ARCH_PIPELINE = [
  {
    step: "ENTRY",
    host: "grafene.in",
    detail: "Organization hub & product directory",
  },
  {
    step: "IDENTITY",
    host: "signin.grafene.in",
    detail: "Issues .grafene.in HTTP-only JWT cookie",
  },
  {
    step: "ECOSYSTEM",
    host: "*.grafene.in",
    detail: "Zero-hop session across Gravitas & Teamlane",
  },
];

export const OrganizationSection: React.FC = () => {
  return (
    <>
      {/* 02 // Split Editorial Manifesto */}
      <section id="organization" className="relative overflow-hidden bg-[#09090b] py-28">
        <HexagonLattice
          reverse
          duration={110}
          className="absolute -left-28 bottom-6 h-[340px] w-[340px] opacity-[0.11] sm:opacity-[0.16]"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Sticky Heading */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-4">
              <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
                02 // THE ORGANIZATION
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.08]">
                Built like a lattice.{" "}
                <span className="text-zinc-500">Ready to scale.</span>
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400 max-w-md pt-2">
                Grafene operates with a focused product-studio model: small engineering
                teams shipping interconnected software with real-world utility.
              </p>
            </div>

            {/* Right Numbered Typographic List (No Box Clutter) */}
            <div className="lg:col-span-7 divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
              {MANIFESTO_POINTS.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                  className="group flex flex-col gap-3 py-8 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="font-display text-4xl text-[#FF4B33] shrink-0">
                    {item.num}
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#FF4B33] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 // Unified Architecture Pipeline */}
      <section id="architecture" className="bg-[#09090b] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
                03 // UNIFIED ARCHITECTURE
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                One Grafene ID. Every App.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 font-display text-sm text-zinc-400">
              <span className="rounded-md border border-zinc-800 bg-[#121215] px-2.5 py-1">
                COOKIE: <span className="text-white">.grafene.in</span>
              </span>
              <span className="rounded-md border border-zinc-800 bg-[#121215] px-2.5 py-1">
                STRATEGY: <span className="text-[#FF4B33]">JWT</span>
              </span>
            </div>
          </div>

          {/* Connected Horizontal Pipeline */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {ARCH_PIPELINE.map((node, idx) => (
              <motion.div
                key={node.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                className="relative flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#121215]/60 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm tracking-widest text-zinc-500">
                    {node.step}
                  </span>
                  {idx < ARCH_PIPELINE.length - 1 && (
                    <ArrowRight className="hidden md:block h-4 w-4 text-[#FF4B33]" />
                  )}
                </div>

                <div className="my-5">
                  <p className="font-display text-2xl text-white">{node.host}</p>
                </div>

                <p className="text-xs leading-relaxed text-zinc-400">{node.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
