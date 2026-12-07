"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarCheck2,
  Camera,
  CheckCircle2,
  Globe,
  Kanban,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  ShieldCheck,
  User as UserIcon,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import GradientASCII from "@/components/ui/GradientASCII";

const GRAVITAS_URL = process.env.NEXT_PUBLIC_GRAVITAS_URL || "https://gravitas.grafene.in";
const TEAMLANE_URL = process.env.NEXT_PUBLIC_TEAMLANE_URL || "https://teamlane.grafene.in";
const SIGNIN_BASE = process.env.NEXT_PUBLIC_SIGNIN_URL || "https://signin.grafene.in";
const EASE = [0.22, 1, 0.36, 1] as const;

type TabKey = "overview" | "edit" | "security";

interface ProfileData {
  id: string;
  name: string;
  email: string;
  image: string | null;
  bio: string;
  location: string;
  website: string;
  role: string;
  emailVerified: boolean;
  hasPassword: boolean;
  providers: string[];
  createdAt: string | null;
}

interface TeamSummary {
  id: string;
  name: string;
  description: string;
  memberCount: number;
}

export default function ProfilePage() {
  const { data: session, status } = useSession();

  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [teams, setTeams] = useState<TeamSummary[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // Edit Profile state
  const [formState, setFormState] = useState({
    name: "",
    bio: "",
    location: "",
    website: "",
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Password state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (status !== "authenticated") return;
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/profile");
        if (!res.ok || cancelled) return;
        const data = await res.json();
        if (cancelled) return;
        if (data.profile) {
          setProfile(data.profile);
          setFormState({
            name: data.profile.name || "",
            bio: data.profile.bio || "",
            location: data.profile.location || "",
            website: data.profile.website || "",
          });
        }
        if (Array.isArray(data.teams)) {
          setTeams(data.teams);
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        if (!cancelled) setLoadingData(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [status]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok) {
        setProfileMsg({ type: "err", text: data.error || "Failed to update profile." });
      } else {
        setProfile((prev) => (prev ? { ...prev, ...data.profile } : prev));
        setProfileMsg({ type: "ok", text: "Profile updated across your Grafene ID." });
      }
    } catch {
      setProfileMsg({ type: "err", text: "Network error while saving profile." });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMsg(null);

    if (passwordForm.newPassword.length < 6) {
      setPasswordMsg({ type: "err", text: "New password must be at least 6 characters." });
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordMsg({ type: "err", text: "Passwords do not match." });
      return;
    }

    setSavingPassword(true);
    try {
      const res = await fetch("/api/profile/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPasswordMsg({ type: "err", text: data.error || "Failed to update password." });
      } else {
        setProfile((prev) => (prev ? { ...prev, hasPassword: true } : prev));
        setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
        setPasswordMsg({ type: "ok", text: data.message || "Password updated." });
      }
    } catch {
      setPasswordMsg({ type: "err", text: "Network error while updating password." });
    } finally {
      setSavingPassword(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    setProfileMsg(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/profile/avatar", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setProfileMsg({ type: "err", text: data.error || "Failed to upload avatar." });
      } else {
        setProfile((prev) => (prev ? { ...prev, image: data.url } : prev));
        setProfileMsg({ type: "ok", text: "Avatar updated via cdn.grafene.in." });
      }
    } catch {
      setProfileMsg({ type: "err", text: "Network error while uploading avatar." });
    } finally {
      setUploadingAvatar(false);
      e.target.value = "";
    }
  };

  const displayName = profile?.name || session?.user?.name || "Grafene Member";
  const displayEmail = profile?.email || session?.user?.email || "";
  const displayImage = profile?.image || session?.user?.image || null;
  const displayRole = profile?.role || session?.user?.role || "user";

  const initials = (displayName || displayEmail || "G")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-[#09090b] text-white">
      <Navbar />

      <main className="relative flex-1 overflow-hidden">
        {/* Inverted rise glow from the top */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-55">
          <div className="h-full w-full rotate-180">
            <GradientASCII
              colors={["#d92f26", "#ff5353", "#df7171", "#f6f4f4"]}
              shape="rise"
              characters=" 01"
              cellSize={18}
              density={0.65}
              gradientOpacity={0.93}
              clickEffect="none"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090b] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-32 pb-20">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Grafene
          </Link>
          <span className="font-display text-sm tracking-widest text-zinc-500 uppercase">
            ACCOUNT CONSOLE
          </span>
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
            transition={{ duration: 0.35, ease: EASE }}
            className="mx-auto max-w-lg rounded-2xl border border-zinc-800 bg-[#121215] p-8 sm:p-10 text-center space-y-6"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-800 bg-[#09090b]">
              <KeyRound className="h-6 w-6 text-[#FF4B33]" />
            </div>

            <div className="space-y-2">
              <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
                GRAFENE ID // ACCOUNT CONSOLE
              </p>
              <h1 className="text-2xl font-extrabold text-white">
                Sign in to access your Grafene Profile
              </h1>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Manage your Grafene ID, connected workspaces, and security settings across
                all <span className="text-zinc-200 font-medium">*.grafene.in</span> apps.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`/auth/signin?callbackUrl=${encodeURIComponent("/profile")}`}
                className="w-full sm:w-auto"
              >
                <Button variant="primary" size="md" className="w-full">
                  Sign in with Grafene ID
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>
              <a
                href={`/auth/signup?callbackUrl=${encodeURIComponent("/profile")}`}
                className="w-full sm:w-auto"
              >
                <Button variant="outline" size="md" className="w-full">
                  Create Account
                </Button>
              </a>
            </div>
          </motion.div>
        )}

        {status === "authenticated" && session?.user && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="space-y-8"
          >
            {/* Identity Header Card */}
            <div className="rounded-2xl border border-zinc-800/90 bg-[#121215]/85 backdrop-blur-md p-7 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-5">
                  <div className="relative group shrink-0">
                    {displayImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={displayImage}
                        alt={displayName}
                        className="h-18 w-18 rounded-2xl border border-zinc-700 object-cover"
                      />
                    ) : (
                      <div className="flex h-18 w-18 items-center justify-center rounded-2xl border border-[#FF4B33]/40 bg-[#FF4B33]/15 font-display text-3xl text-[#FF4B33]">
                        {initials}
                      </div>
                    )}

                    <input
                      ref={avatarInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingAvatar}
                      onClick={() => avatarInputRef.current?.click()}
                      title="Upload avatar"
                      aria-label="Upload avatar"
                      className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-zinc-700 bg-[#09090b] text-zinc-200 shadow-lg transition-colors hover:border-[#FF4B33] hover:text-[#FF4B33] disabled:opacity-50 cursor-pointer"
                    >
                      {uploadingAvatar ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Camera className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-2xl font-extrabold text-white">{displayName}</h1>
                      <span className="rounded-full border border-[#FF4B33]/30 bg-[#FF4B33]/10 px-2.5 py-0.5 text-xs font-medium text-[#FF4B33] uppercase">
                        {displayRole}
                      </span>
                      {profile?.emailVerified && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </span>
                      )}
                    </div>

                    {displayEmail && (
                      <p className="flex items-center gap-1.5 text-sm text-zinc-400">
                        <Mail className="h-3.5 w-3.5 text-zinc-500" />
                        {displayEmail}
                      </p>
                    )}

                    <p className="flex items-center gap-1.5 font-display text-base tracking-wide text-zinc-500">
                      <UserIcon className="h-3.5 w-3.5 text-zinc-500" />
                      ID: {profile?.id || session.user.id}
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

              {/* Tabs */}
              <div className="mt-7 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-5">
                {(
                  [
                    { key: "overview", label: "Overview & Ecosystem" },
                    { key: "edit", label: "Edit Profile" },
                    { key: "security", label: "Security" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === tab.key
                        ? "bg-[#FF4B33] text-white"
                        : "border border-zinc-800 bg-[#09090b] text-zinc-400 hover:text-white hover:border-zinc-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* TAB 1: Overview & Ecosystem */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Bio / Details Strip */}
                {(profile?.bio || profile?.location || profile?.website) && (
                  <div className="rounded-2xl border border-zinc-800 bg-[#121215] p-6 space-y-3">
                    {profile.bio && (
                      <p className="text-sm leading-relaxed text-zinc-300">{profile.bio}</p>
                    )}
                    <div className="flex flex-wrap gap-5 text-xs text-zinc-400">
                      {profile.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#FF4B33]" />
                          {profile.location}
                        </span>
                      )}
                      {profile.website && (
                        <a
                          href={
                            profile.website.startsWith("http")
                              ? profile.website
                              : `https://${profile.website}`
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[#FF4B33] transition-colors"
                        >
                          <Globe className="h-3.5 w-3.5 text-[#FF4B33]" />
                          {profile.website}
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Teamlane Workspaces */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
                        TEAMLANE WORKSPACES
                      </p>
                      <h2 className="text-xl font-bold text-white">Your Active Teams</h2>
                    </div>
                    <a
                      href={TEAMLANE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-zinc-400 hover:text-[#FF4B33] inline-flex items-center gap-1 transition-colors"
                    >
                      Open Teamlane
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {loadingData ? (
                    <div className="rounded-2xl border border-zinc-800 bg-[#121215] p-6 text-xs text-zinc-400 flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin text-[#FF4B33]" />
                      Loading workspaces...
                    </div>
                  ) : teams.length === 0 ? (
                    <div className="rounded-2xl border border-zinc-800 bg-[#121215] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <p className="text-sm text-zinc-400">
                        You haven&apos;t joined any Teamlane workspaces yet.
                      </p>
                      <a href={TEAMLANE_URL} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm">
                          Launch Teamlane
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Button>
                      </a>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {teams.map((team) => (
                        <a
                          key={team.id}
                          href={`${TEAMLANE_URL}/teams/${team.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group rounded-2xl border border-zinc-800 bg-[#121215] p-5 transition-colors hover:border-[#FF4B33]/60"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-base font-bold text-white group-hover:text-[#FF4B33] transition-colors truncate">
                              {team.name}
                            </h3>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-[#FF4B33]" />
                          </div>
                          {team.description && (
                            <p className="mt-1.5 text-xs text-zinc-400 line-clamp-2">
                              {team.description}
                            </p>
                          )}
                          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-zinc-500">
                            <Users className="h-3.5 w-3.5 text-[#FF4B33]" />
                            {team.memberCount} {team.memberCount === 1 ? "member" : "members"}
                          </p>
                        </a>
                      ))}
                    </div>
                  )}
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
              </div>
            )}

            {/* TAB 2: Edit Profile */}
            {activeTab === "edit" && (
              <form
                onSubmit={handleSaveProfile}
                className="rounded-2xl border border-zinc-800 bg-[#121215] p-7 sm:p-8 space-y-5"
              >
                <div className="space-y-1">
                  <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
                    IDENTITY SETTINGS
                  </p>
                  <h2 className="text-xl font-bold text-white">Edit Grafene Profile</h2>
                </div>

                {profileMsg && (
                  <div
                    className={`rounded-xl border px-4 py-3 text-xs ${
                      profileMsg.type === "ok"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-red-500/30 bg-red-500/10 text-red-300"
                    }`}
                  >
                    {profileMsg.text}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-zinc-300">
                      Display Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                      className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 text-sm text-white focus:border-[#FF4B33] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-zinc-300">
                      Location
                    </label>
                    <input
                      type="text"
                      value={formState.location}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, location: e.target.value }))
                      }
                      placeholder="City, Country"
                      className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4B33] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-zinc-300">
                    Website / Portfolio
                  </label>
                  <input
                    type="text"
                    value={formState.website}
                    onChange={(e) => setFormState((p) => ({ ...p, website: e.target.value }))}
                    placeholder="https://yourdomain.com"
                    className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4B33] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-zinc-300">Bio</label>
                  <textarea
                    rows={3}
                    maxLength={280}
                    value={formState.bio}
                    onChange={(e) => setFormState((p) => ({ ...p, bio: e.target.value }))}
                    placeholder="Tell teams and organizers a bit about yourself..."
                    className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4B33] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="md" disabled={savingProfile}>
                    {savingProfile ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Save Changes"
                    )}
                  </Button>
                </div>
              </form>
            )}

            {/* TAB 3: Security */}
            {activeTab === "security" && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5 rounded-2xl border border-zinc-800 bg-[#121215] p-7 space-y-5">
                  <div className="space-y-1">
                    <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
                      SIGN-IN METHODS
                    </p>
                    <h2 className="text-xl font-bold text-white">Connected Providers</h2>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-3">
                      <span className="text-sm font-medium text-white">Google OAuth</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          profile?.providers.includes("google")
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                            : "bg-zinc-800 text-zinc-400"
                        }`}
                      >
                        {profile?.providers.includes("google") ? "Linked" : "Not linked"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-3">
                      <span className="text-sm font-medium text-white">Email &amp; Password</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          profile?.hasPassword
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                            : "bg-zinc-800 text-zinc-400"
                        }`}
                      >
                        {profile?.hasPassword ? "Enabled" : "Not set"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl border border-zinc-800/80 bg-[#09090b] p-3.5 text-xs text-zinc-400">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                    <span>
                      Your Grafene ID uses an HTTP-only JWT session shared across{" "}
                      <code className="text-zinc-200">.grafene.in</code>.
                    </span>
                  </div>
                </div>

                <form
                  onSubmit={handleSavePassword}
                  className="lg:col-span-7 rounded-2xl border border-zinc-800 bg-[#121215] p-7 space-y-4"
                >
                  <div className="space-y-1">
                    <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
                      PASSWORD
                    </p>
                    <h2 className="text-xl font-bold text-white">
                      {profile?.hasPassword ? "Change Password" : "Set Account Password"}
                    </h2>
                  </div>

                  {passwordMsg && (
                    <div
                      className={`rounded-xl border px-4 py-3 text-xs ${
                        passwordMsg.type === "ok"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                          : "border-red-500/30 bg-red-500/10 text-red-300"
                      }`}
                    >
                      {passwordMsg.text}
                    </div>
                  )}

                  {profile?.hasPassword && (
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-zinc-300">
                        Current Password
                      </label>
                      <input
                        type="password"
                        required
                        value={passwordForm.currentPassword}
                        onChange={(e) =>
                          setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))
                        }
                        className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 text-sm text-white focus:border-[#FF4B33] focus:outline-none"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-zinc-300">
                        New Password
                      </label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={passwordForm.newPassword}
                        onChange={(e) =>
                          setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))
                        }
                        className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 text-sm text-white focus:border-[#FF4B33] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-zinc-300">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={passwordForm.confirmPassword}
                        onChange={(e) =>
                          setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))
                        }
                        className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 text-sm text-white focus:border-[#FF4B33] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button type="submit" variant="primary" size="md" disabled={savingPassword}>
                      {savingPassword ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <Lock className="h-4 w-4" />
                          {profile?.hasPassword ? "Update Password" : "Set Password"}
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
