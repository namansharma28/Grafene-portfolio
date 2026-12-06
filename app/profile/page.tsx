"use client";

import React from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarCheck2,
  Kanban,
  KeyRound,
  LogOut,
  Mail,
  ShieldCheck,
  User as UserIcon,
  Loader2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";

const SIGNIN_BASE = process.env.NEXT_PUBLIC_SIGNIN_URL || "https://signin.grafene.in";
const GRAVITAS_URL = process.env.NEXT_PUBLIC_GRAVITAS_URL || "https://gravitas.grafene.in";
const TEAMLANE_URL = process.env.NEXT_PUBLIC_TEAMLANE_URL || "https://teamlane.grafene.in";

export default function ProfilePage() {
  const { data: session, status } = useSession();

  const buildAuthHref = (path: "/auth/signin" | "/auth/signup") => {
    return `${path}?callbackUrl=${encodeURIComponent("/profile")}`;
  };

  const initials = (session?.user?.name || session?.user?.email || "G")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-[#09090b] text-white">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-5xl px-6 pt-32 pb-20">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Grafene
          </Link>
        </div>

        {status === "loading" && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-[#121215] py-24">
            <Loader2 className="h-7 w-7 animate-spin text-[#FF4B33]" />
            <p className="mt-4 text-sm text-zinc-400">Verifying Grafene ID session...</p>
          </div>
        )}

        {status === "unauthenticated" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto max-w-lg rounded-2xl border border-zinc-800 bg-[#121215] p-8 sm:p-10 text-center space-y-6"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-800 bg-[#09090b]">
              <KeyRound className="h-6 w-6 text-[#FF4B33]" />
            </div>

            <div className="space-y-2">
              <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
                GRAFENE ID // PROFILE
              </p>
              <h1 className="text-2xl font-extrabold text-white">
                Sign in to view your Grafene Profile
              </h1>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Authenticate once with{" "}
                <span className="text-zinc-200 font-medium">signin.grafene.in</span> to
                access your profile and connected Grafene ecosystem applications.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a href={buildAuthHref("/auth/signin")} className="w-full sm:w-auto">
                <Button variant="primary" size="md" className="w-full">
                  Sign in with Grafene ID
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>
              <a href={buildAuthHref("/auth/signup")} className="w-full sm:w-auto">
                <Button variant="outline" size="md" className="w-full">
                  Create Account
                </Button>
              </a>
            </div>
          </motion.div>
        )}

        {status === "authenticated" && session?.user && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-8"
          >
            {/* Profile Identity Card */}
            <div className="rounded-2xl border border-zinc-800 bg-[#121215] p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-5">
                  {session.user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={session.user.image}
                      alt={session.user.name || "Grafene User"}
                      className="h-18 w-18 rounded-2xl border border-zinc-700 object-cover"
                    />
                  ) : (
                    <div className="flex h-18 w-18 items-center justify-center rounded-2xl border border-[#FF4B33]/40 bg-[#FF4B33]/15 font-display text-3xl text-[#FF4B33]">
                      {initials}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-2xl font-extrabold text-white">
                        {session.user.name || "Grafene Member"}
                      </h1>
                      <span className="rounded-full border border-[#FF4B33]/30 bg-[#FF4B33]/10 px-2.5 py-0.5 text-xs font-medium text-[#FF4B33] uppercase">
                        {session.user.role || "user"}
                      </span>
                    </div>

                    {session.user.email && (
                      <p className="flex items-center gap-1.5 text-sm text-zinc-400">
                        <Mail className="h-3.5 w-3.5 text-zinc-500" />
                        {session.user.email}
                      </p>
                    )}

                    <p className="flex items-center gap-1.5 font-display text-base tracking-wide text-zinc-500">
                      <UserIcon className="h-3.5 w-3.5 text-zinc-500" />
                      ID: {session.user.id}
                    </p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => signOut({ callbackUrl: "/" })}
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </Button>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-xl border border-zinc-800/90 bg-[#09090b] px-4 py-3 text-xs text-zinc-400">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Active single sign-on session on{" "}
                  <code className="text-zinc-200">.grafene.in</code> — your Grafene ID
                  is authenticated across Gravitas and Teamlane.
                </span>
              </div>
            </div>

            {/* Connected Ecosystem Apps */}
            <div className="space-y-4">
              <div>
                <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
                  CONNECTED ECOSYSTEM
                </p>
                <h2 className="text-xl font-bold text-white">
                  Launch Grafene Applications
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <a
                  href={GRAVITAS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-zinc-800 bg-[#121215] p-6 transition-colors hover:border-[#FF4B33]/60"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-[#09090b]">
                      <CalendarCheck2 className="h-5 w-5 text-[#FF4B33]" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-[#FF4B33] transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#FF4B33] transition-colors">
                    Gravitas
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Events, communities, forms &amp; ticketing.
                  </p>
                </a>

                <a
                  href={TEAMLANE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-zinc-800 bg-[#121215] p-6 transition-colors hover:border-[#FF4B33]/60"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-[#09090b]">
                      <Kanban className="h-5 w-5 text-[#FF4B33]" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-[#FF4B33] transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#FF4B33] transition-colors">
                    Teamlane
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Team boards, chat &amp; collaborative workspace.
                  </p>
                </a>

                <a
                  href={SIGNIN_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-zinc-800 bg-[#121215] p-6 transition-colors hover:border-[#FF4B33]/60"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-[#09090b]">
                      <KeyRound className="h-5 w-5 text-[#FF4B33]" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-[#FF4B33] transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#FF4B33] transition-colors">
                    Grafene Auth
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Centralized SSO &amp; identity management.
                  </p>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
