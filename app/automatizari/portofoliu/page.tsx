import type { Metadata } from "next";
import { Landmark, Building2 } from "lucide-react";
import { Section, SectionHeading, PageHero, CTASection } from "@/components/ui";
import { SectionReveal } from "@/components/SectionReveal";
import { clientGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portofoliu & Clienți",
  description:
    "Un istoric dovedit de proiecte livrate la timp pentru clienți de top: Renault, Dacia, Valeo, Kärcher, Hotel Paradise, UPIT, Crucea Caraiman.",
};

const emblematic = [
  {
    icon: Landmark,
    title: "Monumentul Crucea Caraiman",
    text: "Sistem de automatizare pentru VideoWall și iluminatul arhitectural al monumentului.",
  },
  {
    icon: Building2,
    title: "Universitatea din Pitești (UPIT)",
    text: "Automatizarea sistemului de termoficare la nivelul universității.",
  },
];

export default function PortofoliuPage() {
  return (
    <>
      <PageHero
        eyebrow="Portofoliu"
        title="Proiecte livrate la timp, pentru clienți de top"
        subtitle="Succesul nostru se bazează pe servicii ireproșabile, mentenanță dedicată și un istoric dovedit."
      />

      <Section>
        <SectionHeading eyebrow="Clienți" title="Cu cine am lucrat" />
        <div className="grid gap-6 sm:grid-cols-2">
          {clientGroups.map((g, i) => (
            <SectionReveal key={g.category} delay={(i % 2) * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">
                  {g.category}
                </h3>
                <ul className="space-y-2">
                  {g.clients.map((c) => (
                    <li
                      key={c}
                      className="flex items-center gap-3 text-foreground"
                    >
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading
          eyebrow="Proiecte emblematice"
          title="Realizări de care suntem mândri"
        />
        <div className="grid gap-6 md:grid-cols-2">
          {emblematic.map((p, i) => (
            <SectionReveal key={p.title} delay={i * 0.08}>
              <div className="flex h-full gap-4 rounded-2xl border border-border bg-background p-6">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <p.icon className="h-6 w-6" aria-hidden />
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted">{p.text}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      <CTASection
        title="Vrei să fii următorul nostru client mulțumit?"
        subtitle="Hai să discutăm despre proiectul tău."
      />
    </>
  );
}
