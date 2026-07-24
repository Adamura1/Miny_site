import type { Metadata } from "next";
import { Section, SectionHeading, PageHero, CTASection } from "@/components/ui";
import { SectionReveal } from "@/components/SectionReveal";
import { industrialProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Automatizări Industriale & Eficiență Energetică",
  description:
    "Soluții la cheie pentru industrie și instituții: tablouri electrice, automatizări la 400V, management energetic și sisteme fotovoltaice.",
};

export default function IndustrialPage() {
  return (
    <>
      <PageHero
        eyebrow="Industrial & Energie"
        title="Automatizări industriale care reduc costurile operaționale"
        subtitle="Expertiză tehnică avansată în gestionarea proiectelor complexe pentru sectorul industrial și instituțional, cu soluții la cheie."
      />

      <Section>
        <SectionHeading
          eyebrow="Proiecte & capabilități"
          title="Ce livrăm pentru clienții industriali"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industrialProjects.map((p, i) => (
            <SectionReveal key={p.title} delay={(i % 3) * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg">
                <span className="mb-3 inline-block w-fit rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  {p.client}
                </span>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="text-sm text-muted">{p.text}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      <CTASection
        title="Ai un proiect industrial complex?"
        subtitle="Proiectăm și executăm soluții la cheie, cu documentație tehnică completă și respectarea standardelor de siguranță."
      />
    </>
  );
}
