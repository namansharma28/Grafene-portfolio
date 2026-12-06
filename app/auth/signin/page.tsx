"use client";

import React, { Suspense, useEffect, useState } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import { GrafeneLogo } from "@/components/ui/GrafeneLogo";
import { Button } from "@/components/ui/Button";

function SignInContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useSession();

  const callbackUrl = searchParams.get("callbackUrl") || "/profile";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (status === "authenticated") {
      router.replace(callbackUrl);
    }
  }, [status, callbackUrl, router]);

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        callbackUrl,
        redirect: false,
      });

      if (result?.error) {
        if (result.error.includes("GOOGLE_ACCOUNT_EXISTS")) {
          setErrorMessage("This account uses Google Sign-In. Please continue with Google.");
        } else if (result.error.includes("verify your email")) {
          setErrorMessage("Please verify your email address before signing in.");
        } else {
          setErrorMessage("Invalid email or password.");
        }
      } else if (result?.ok) {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      setErrorMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    setErrorMessage(null);
    await signIn("google", { callbackUrl });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#09090b] px-6 py-12 text-white">
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <GrafeneLogo size="sm" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#121215] p-8 space-y-6">
          <div className="space-y-1.5">
            <p className="font-display text-base tracking-wider text-[#FF4B33] uppercase">
              LOCALHOST DEV // GRAFENE DB
            </p>
            <h1 className="text-2xl font-extrabold text-white">Sign in to Grafene</h1>
            <p className="text-xs text-zinc-400">
              Authenticates directly against the shared Grafene MongoDB database.
            </p>
          </div>

          {errorMessage && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-300">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <Button
            type="button"
            variant="outline"
            size="md"
            disabled={isGoogleLoading || isLoading}
            onClick={handleGoogleSignIn}
            className="w-full"
          >
            {isGoogleLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Continue with Google"
            )}
          </Button>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-zinc-800" />
            <span className="mx-3 text-xs text-zinc-500 uppercase">or email</span>
            <div className="flex-grow border-t border-zinc-800" />
          </div>

          <form onSubmit={handleCredentialsSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-medium text-zinc-300">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4B33] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-xs font-medium text-zinc-300">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-zinc-800 bg-[#09090b] px-4 py-2.5 pr-10 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4B33] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={isLoading || isGoogleLoading}
              className="w-full"
            >
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign in"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#09090b] text-white">
          <Loader2 className="h-6 w-6 animate-spin text-[#FF4B33]" />
        </div>
      }
    >
      <SignInContent />
    </Suspense>
  );
}
