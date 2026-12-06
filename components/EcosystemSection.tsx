"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarCheck2, Kanban, KeyRound, Sparkles } from "lucide-react";
import GradientASCII from "@/components/ui/GradientASCII";

const EASE = [0.22, 1, 0.36, 1] as const;

interface ProductItem {
  code: string;
  name: string;
  domain: string;
  href: string;
  status: "Live" | "Core Infrastructure" | "In R&D";
  tagline: string;
  description: string;
  highlights: string[];
  span: string;
  icon: React.ReactNode;
}

const PRODUCTS: ProductItem[] = [
  {
    code: "01",
    name: "Gravitas",
    domain: "gravitas.grafene.in",
    href: process.env.NEXT_PUBLIC_GRAVITAS_URL || "https://gravitas.grafene.in",
    status: "Live",
    tagline: "Events, Communities & Ticketing Engine",
    description:
      "Host events, manage registrations, issue verifiable tickets, run quizzes, and sync live analytics.",
    highlights: ["Custom Forms", "Ticketing", "Community Hubs"],
    span: "md:col-span-7",
    icon: <CalendarCheck2 className="h-5 w-5 text-[#FF4B33]" />,
  },
  {
    code: "02",
    name: "Teamlane",
    domain: "teamlane.grafene.in",
    href: process.env.NEXT_PUBLIC_TEAMLANE_URL || "https://teamlane.grafene.in",
    status: "Live",
    tagline: "Real-Time Team Workspace",
    description:
      "Task boards, team chat, shared notes, and direct Gravitas event sync in one workspace.",
    highlights: ["Kanban", "Live Chat", "Event Sync"],
    span: "md:col-span-5",
    icon: <Kanban className="h-5 w-5 text-[#FF4B33]" />,
  },
  {
    code: "03",
    name: "Grafene Auth",
    domain: "signin.grafene.in",
    href: process.env.NEXT_PUBLIC_SIGNIN_URL || "https://signin.grafene.in",
    status: "Core Infrastructure",
    tagline: "Unified Global Identity",
    description:
      "Centralized SSO powering every *.grafene.in app via shared JWT sessions and OAuth.",
    highlights: ["Cross-Subdomain SSO", "Google & OTP"],
    span: "md:col-span-5",
    icon: <KeyRound className="h-5 w-5 text-[#FF4B33]" />,
  },
  {
    code: "04",
    name: "Grafene Labs",
    domain: "grafene.in/#contact",
    href: "#contact",
    status: "In R&D",
    tagline: "Next-Generation Developer & Enterprise Tools",
    description:
      "Internal R&D incubator building applied AI workflows and scalable SaaS infrastructure as Grafene grows into a technology company.",
    highlights: ["Applied AI", "Developer Tooling", "Partner Systems"],
    span: "md:col-span-7",
    icon: <Sparkles className="h-5 w-5 text-[#FF4B33]" />,
  },
];

export const EcosystemSection: React.FC = () => {
  return (
    <section id="ecosystem" className="relative overflow-hidden bg-[#09090b] py-28">
      {/* Background GradientASCII */}
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <GradientASCII
          colors={["#d92f26", "#ff5353", "#df7171", "#f6f4f4"]}
          shape="pinch"
          characters=" 01"
          cellSize={18}
          density={0.8}
          gradientOpacity={0.93}
          clickEffect="none"
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#09090b] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09090b] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
              01 // PRODUCT ECOSYSTEM
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Platforms Under Grafene
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-400">
            Independent products on dedicated subdomains, bound by one identity layer.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {PRODUCTS.map((product, index) => {
            const isExternal = product.href.startsWith("http");
            return (
              <motion.a
                key={product.code}
                href={product.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
                className={`${product.span} group relative flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#121215]/75 backdrop-blur-md p-7 transition-colors duration-200 hover:border-[#FF4B33]/60 hover:bg-[#151519]/85 hover:shadow-[0_12px_36px_rgba(255,75,51,0.08)]`}
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl text-[#FF4B33]">
                        {product.code}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#09090b]/90">
                        {product.icon}
                      </div>
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        product.status === "Live"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                          : product.status === "Core Infrastructure"
                            ? "border-[#FF4B33]/30 bg-[#FF4B33]/10 text-[#FF4B33]"
                            : "border-zinc-700 bg-zinc-800/60 text-zinc-300"
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white group-hover:text-[#FF4B33] transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-zinc-500">
                    {product.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300/90">
                    {product.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-800/70">
                  <div className="flex flex-wrap gap-2">
                    {product.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-zinc-800 bg-[#09090b]/80 px-2.5 py-0.5 text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-display text-base text-zinc-300 group-hover:text-[#FF4B33] transition-colors">
                    {product.domain}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
