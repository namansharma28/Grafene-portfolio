import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EcosystemSection } from "@/components/EcosystemSection";
import { OrganizationSection } from "@/components/OrganizationSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { AmbientEffects } from "@/components/ui/AmbientEffects";
import { HomeExperience } from "@/components/HomeExperience";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Grafene",
  url: "https://grafene.in",
  email: "contact@grafene.in",
  description:
    "Technology organization building connected software ecosystems including Gravitas, Teamlane, and Grafene Auth.",
  sameAs: [
    "https://gravitas.grafene.in",
    "https://teamlane.grafene.in",
    "https://signin.grafene.in",
  ],
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090b] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <HomeExperience>
        <AmbientEffects />
        <Navbar />
        <main className="flex-1">
          <Hero />
          <EcosystemSection />
          <OrganizationSection />
          <FAQSection />
        </main>
        <Footer />
      </HomeExperience>
    </div>
  );
}
