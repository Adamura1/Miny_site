import type { Metadata } from "next";
import Image from "next/image";
import { Section, SectionHeading, FeatureCard, PageHero, CTASection } from "@/components/ui";
import { SectionReveal } from "@/components/SectionReveal";
import { pvFeatures } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sisteme Fotovoltaice & Management Energetic",
  description:
    "Independență energetică: monitorizare producție vs. consum în timp real și comutare inteligentă între rețea, generator și panouri fotovoltaice.",
};

export default function FotovoltaicePage() {
  return (
    <>
      <PageHero
        eyebrow="Fotovoltaice"
        title="Tranziția către independența energetică"
        subtitle="Sisteme fotovoltaice complete și management energetic inteligent care elimină pierderile și reduc costurile."
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="grid gap-6">
            {pvFeatures.map((f, i) => (
              <FeatureCard key={f.title} icon={f.icon} title={f.title} index={i}>
                {f.text}
              </FeatureCard>
            ))}
          </div>
          <SectionReveal delay={0.15}>
            <div className="overflow-hidden rounded-3xl border border-border shadow-lg">
              <Image
                src="/img/energy-efficiency.jpeg"
                alt="Eficiență energetică și sisteme fotovoltaice"
                width={640}
                height={520}
                className="h-full w-full object-cover"
              />
            </div>
          </SectionReveal>
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading
          centered
          eyebrow="Cum funcționează"
          title="Energie gestionată inteligent"
          subtitle="Integrăm tablouri electrice cu contactoare inteligente și analizoare de rețea trifazice (ZigBee/Wi-Fi), cu comutare automată între rețea, generator și sistemele fotovoltaice."
        />
      </Section>

      <CTASection
        title="Vrei să produci propria energie?"
        subtitle="Proiectăm și instalăm sistemul fotovoltaic potrivit, cu monitorizare și management complet."
      />
    </>
  );
}
