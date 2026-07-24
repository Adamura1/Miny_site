import type { Metadata } from "next";
import { Section, SectionHeading, FeatureCard, PageHero, CTASection } from "@/components/ui";
import { SectionReveal } from "@/components/SectionReveal";
import { itFeatures } from "@/lib/content";

export const metadata: Metadata = {
  title: "IT, Rețelistică & Printare 3D / Gravură Laser",
  description:
    "Infrastructură fiabilă: rețele Wi-Fi Mesh, supraveghere AI, plus printare 3D și gravură laser de precizie la standarde auto.",
};

export default function ItPage() {
  return (
    <>
      <PageHero
        eyebrow="IT & Rețelistică"
        title="Infrastructura fiabilă — inima oricărei automatizări"
        subtitle="Rețele de date de mare viteză, supraveghere video avansată și fabricare de precizie, toate sub același acoperiș."
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {itFeatures.map((f, i) => (
            <FeatureCard key={f.title} icon={f.icon} title={f.title} index={i}>
              {f.text}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionReveal>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              centered
              eyebrow="Standarde industriale"
              title="Precizie la nivel auto"
            />
            <p className="text-muted">
              Producem componente customizate și plăcuțe tehnice de identificare
              din aluminiu la standardele industriei auto, inclusiv pentru
              diviziile{" "}
              <strong className="text-foreground">
                Volkswagen AG, Audi AG și SEAT SA
              </strong>
              .
            </p>
          </div>
        </SectionReveal>
      </Section>

      <CTASection
        title="Ai nevoie de infrastructură solidă?"
        subtitle="Proiectăm rețele, sisteme de supraveghere și componente de precizie adaptate nevoilor tale."
      />
    </>
  );
}
