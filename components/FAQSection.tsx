"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { HexagonLattice } from "@/components/ui/HexagonLattice";

const EASE = [0.22, 1, 0.36, 1] as const;

const FAQS = [
  {
    num: "01",
    question: "What is Grafene?",
    answer:
      "Grafene is a technology organization building an interconnected suite of software products—including Gravitas for events and communities, Teamlane for team collaboration, and Grafene Auth for unified single sign-on.",
  },
  {
    num: "02",
    question: "How does a single Grafene ID work across apps?",
    answer:
      "All Grafene applications authenticate through signin.grafene.in and share a secure cross-subdomain session on .grafene.in. Signing in once gives you seamless access across Gravitas, Teamlane, and upcoming Grafene platforms.",
  },
  {
    num: "03",
    question: "Can organizations or teams adopt Grafene products?",
    answer:
      "Yes. Gravitas and Teamlane are built for real-world teams, event organizers, and growing organizations. You can launch an account directly through either platform or reach out to discuss custom deployments.",
  },
  {
    num: "04",
    question: "How can I collaborate or build with Grafene?",
    answer:
      "We are always open to connecting with engineers, product designers, and strategic partners as we scale Grafene into a full-fledged technology company. Reach out at contact@grafene.in.",
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-[#09090b] py-28">
      <HexagonLattice
        duration={100}
        className="absolute -right-24 -bottom-16 h-[320px] w-[320px] opacity-[0.10] sm:opacity-[0.14]"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-3">
            <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
              04 // FREQUENTLY ASKED
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Quick Answers
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed pt-1">
              Everything you need to know about the Grafene organization and ecosystem.
            </p>
          </div>

          {/* Right Column: Minimalist Hairline Accordion */}
          <div className="lg:col-span-8 divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-lg text-[#FF4B33]">
                        {faq.num}
                      </span>
                      <span className="text-base font-semibold text-white group-hover:text-[#FF4B33] transition-colors sm:text-lg">
                        {faq.question}
                      </span>
                    </div>
                    <span className="shrink-0 text-zinc-500 group-hover:text-[#FF4B33] transition-colors">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-9 text-sm leading-relaxed text-zinc-400">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
