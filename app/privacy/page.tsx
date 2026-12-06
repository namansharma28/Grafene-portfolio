import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Grafene and connected ecosystem applications (grafene.in, signin.grafene.in, gravitas.grafene.in, teamlane.grafene.in).",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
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
            LEGAL // PRIVACY POLICY
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="text-xs text-zinc-500">
            Effective Date: December 2026 &middot; Applies to grafene.in and *.grafene.in
          </p>
        </div>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-zinc-300">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">1. Overview</h2>
            <p className="text-zinc-400">
              Grafene (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) operates the
              Grafene ecosystem, including <span className="text-zinc-200">grafene.in</span>,{" "}
              <span className="text-zinc-200">signin.grafene.in</span> (Grafene Auth),{" "}
              <span className="text-zinc-200">gravitas.grafene.in</span> (Gravitas), and{" "}
              <span className="text-zinc-200">teamlane.grafene.in</span> (Teamlane). This
              Privacy Policy explains what information we collect, how we use it, and how
              we protect it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">2. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-2 text-zinc-400">
              <li>
                <span className="text-zinc-200 font-medium">Account Information:</span>{" "}
                Name, email address, profile picture, and authentication credentials when
                you register or sign in via Grafene Auth or Google OAuth.
              </li>
              <li>
                <span className="text-zinc-200 font-medium">Platform Data:</span>{" "}
                Event registrations, community memberships, tickets, team boards, messages,
                and workspaces you create or participate in across Gravitas and Teamlane.
              </li>
              <li>
                <span className="text-zinc-200 font-medium">Session &amp; Technical Data:</span>{" "}
                HTTP-only authentication cookies scoped to{" "}
                <code className="rounded bg-zinc-900 px-1.5 py-0.5 text-xs text-[#FF4B33]">
                  .grafene.in
                </code>{" "}
                to keep you signed in securely across Grafene applications.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">3. How We Use Information</h2>
            <p className="text-zinc-400">
              We use your information strictly to operate, authenticate, and improve Grafene
              services—such as single sign-on across{" "}
              <span className="text-zinc-200">*.grafene.in</span>, sending transactional
              verification codes or event tickets, and maintaining workspace security. We do
              not sell your personal data to third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">4. Google OAuth Data</h2>
            <p className="text-zinc-400">
              When you choose &ldquo;Continue with Google&rdquo;, we request only your basic
              profile information (name, email, and avatar) to create or link your Grafene
              ID. We do not access private Google Drive, Gmail, or other unrelated scopes
              unless explicitly authorized by you for a specific feature (such as Google
              Sheets event export in Gravitas).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">5. Data Retention &amp; Contact</h2>
            <p className="text-zinc-400">
              You may request access to, correction of, or deletion of your account data at
              any time by contacting{" "}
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
