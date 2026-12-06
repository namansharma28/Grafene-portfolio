"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogOut, ArrowUpRight, User } from "lucide-react";
import { GrafeneLogo } from "@/components/ui/GrafeneLogo";
import { Button } from "@/components/ui/Button";

const EASE = [0.22, 1, 0.36, 1] as const;

const NAV_LINKS = [
  { label: "Ecosystem", href: "/#ecosystem" },
  { label: "Organization", href: "/#organization" },
  { label: "Architecture", href: "/#architecture" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const Navbar: React.FC = () => {
  const { data: session, status } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const buildAuthUrl = (path: "/auth/signin" | "/auth/signup") => {
    return `${path}?callbackUrl=${encodeURIComponent("/profile")}`;
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="fixed top-4 left-0 right-0 z-50 px-4"
    >
      <div className="mx-auto flex h-15 max-w-5xl items-center justify-between rounded-full border border-zinc-800/90 bg-[#121215]/80 px-5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.55)]">
        <GrafeneLogo size="sm" />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs lg:text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          {status === "authenticated" && session?.user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/profile"
                className="flex items-center gap-2 rounded-full border border-zinc-700/80 bg-[#09090b]/90 px-3.5 py-1.5 text-xs text-zinc-200 transition-all duration-200 hover:border-[#FF4B33]/60 hover:text-white"
              >
                <User className="h-3.5 w-3.5 text-[#FF4B33]" />
                <span className="max-w-[130px] truncate font-medium">
                  {session.user.name || session.user.email}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                title="Sign out"
                aria-label="Sign out"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-800 bg-[#09090b]/80 text-zinc-400 transition-all duration-200 hover:border-zinc-700 hover:text-white active:scale-95 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/profile"
                className="text-xs font-medium text-zinc-400 hover:text-white px-2.5 py-1.5 transition-colors duration-200"
              >
                Profile
              </Link>
              <a href={buildAuthUrl("/auth/signin")}>
                <Button variant="ghost" size="sm">
                  Sign in
                </Button>
              </a>
              <a href={buildAuthUrl("/auth/signup")}>
                <Button variant="primary" size="sm">
                  Grafene ID
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </a>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-full border border-zinc-800 bg-[#09090b]/80 p-2 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="md:hidden mx-auto mt-2 max-w-5xl rounded-2xl border border-zinc-800/90 bg-[#121215]/95 px-6 py-5 backdrop-blur-xl shadow-2xl space-y-4"
          >
            <nav className="flex flex-col space-y-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-zinc-300 hover:text-[#FF4B33] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-zinc-300 hover:text-[#FF4B33] transition-colors"
              >
                Profile
              </Link>
            </nav>
            <div className="pt-3 border-t border-zinc-800 flex flex-col gap-2.5">
              {status === "authenticated" && session?.user ? (
                <>
                  <Link href="/profile" onClick={() => setMobileOpen(false)} className="w-full">
                    <Button variant="outline" size="sm" className="w-full">
                      <User className="h-4 w-4" />
                      {session.user.name || session.user.email}
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="w-full"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </Button>
                </>
              ) : (
                <>
                  <a href={buildAuthUrl("/auth/signin")} className="w-full">
                    <Button variant="outline" size="sm" className="w-full">
                      Sign in
                    </Button>
                  </a>
                  <a href={buildAuthUrl("/auth/signup")} className="w-full">
                    <Button variant="primary" size="sm" className="w-full">
                      Create Grafene ID
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </a>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
