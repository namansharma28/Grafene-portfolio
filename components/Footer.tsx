import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GrafeneLogo } from "@/components/ui/GrafeneLogo";
import { Button } from "@/components/ui/Button";
import GradientASCII from "@/components/ui/GradientASCII";

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#09090b] pt-20">
      {/* Background GradientASCII (rise from bottom) */}
      <div className="pointer-events-none absolute inset-0 opacity-65">
        <GradientASCII
          colors={["#d92f26", "#ff5353", "#df7171", "#f6f4f4"]}
          shape="rise"
          characters=" 01"
          cellSize={18}
          density={0.65}
          gradientOpacity={0.93}
          clickEffect="none"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#09090b] to-transparent" />
      </div>

      {/* Typographic Finale */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-48">
        <div className="space-y-6">
          <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
            05 // CONNECT WITH GRAFENE
          </p>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.05]">
              Let&apos;s build <br className="hidden sm:block" />
              <span className="text-zinc-400">what&apos;s next.</span>
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:contact@grafene.in"
                className="group inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#121215]/85 backdrop-blur-md px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF4B33] hover:text-[#FF4B33]"
              >
                contact@grafene.in
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="/auth/signin?callbackUrl=%2Fprofile">
                <Button variant="primary" size="md">
                  Grafene ID
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 pb-12">
          <div className="flex items-center gap-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            <GrafeneLogo size="sm" />
            <span className="text-xs font-medium text-zinc-200">
              &copy; {new Date().getFullYear()} Grafene
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs font-medium text-zinc-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            <Link href="/privacy" className="hover:text-[#FF4B33] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#FF4B33] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
