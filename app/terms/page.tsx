import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing the use of Grafene and connected applications (grafene.in, signin.grafene.in, gravitas.grafene.in, teamlane.grafene.in).",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090b] text-white">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-4xl px-6 pt-32 pb-20">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Grafene
          </Link>
        </div>

        <div className="space-y-4 border-b border-zinc-800/80 pb-8">
          <p className="font-display text-lg tracking-wider text-[#FF4B33] uppercase">
            LEGAL // TERMS OF SERVICE
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Terms of Service
          </h1>
          <p className="text-xs text-zinc-500">
            Effective Date: December 2026 &middot; Applies to grafene.in and *.grafene.in
          </p>
        </div>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-zinc-300">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">1. Acceptance of Terms</h2>
            <p className="text-zinc-400">
              By accessing or using <span className="text-zinc-200">grafene.in</span> or any
              connected Grafene application (including Grafene Auth, Gravitas, and Teamlane),
              you agree to these Terms of Service and our{" "}
              <Link href="/privacy" className="text-[#FF4B33] hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">2. Grafene ID &amp; Accounts</h2>
            <p className="text-zinc-400">
              Your Grafene ID provides single sign-on access across{" "}
              <span className="text-zinc-200">*.grafene.in</span> services. You are
              responsible for maintaining the confidentiality of your credentials and for all
              activity conducted under your account.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">3. Acceptable Use</h2>
            <p className="text-zinc-400">
              You agree not to misuse Grafene services, attempt unauthorized access to
              accounts or infrastructure, distribute spam or malicious content, or disrupt
              other users&apos; events, communities, or team workspaces.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">4. Intellectual Property</h2>
            <p className="text-zinc-400">
              The Grafene brand, logos, software, and platform interfaces remain the
              property of Grafene. Content you create or upload (such as event details,
              forms, and team notes) remains yours, and you grant us the limited right to
              host and display it to operate the service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">5. Contact</h2>
            <p className="text-zinc-400">
              Questions regarding these Terms can be directed to{" "}
              <a
                href="mailto:contact@grafene.in"
                className="text-[#FF4B33] hover:underline"
              >
                contact@grafene.in
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
