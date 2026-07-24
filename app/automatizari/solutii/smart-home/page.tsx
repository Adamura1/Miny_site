import type { Metadata } from "next";
import Image from "next/image";
import { MessageSquareQuote } from "lucide-react";
import { Section, SectionHeading, FeatureCard, PageHero, CTASection } from "@/components/ui";
import { SectionReveal } from "@/components/SectionReveal";
import { Icon } from "@/components/Icon";
import { smartHomeFeatures, scenarios, controlMethods } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case & Clădiri Inteligente (Smart Home)",
  description:
    "Controlează și monitorizează casa de oriunde: climă, energie, acces, siguranță, iluminat și monitorizare video.",
};

export default function SmartHomePage() {
  return (
    <>
      <PageHero
        eyebrow="Smart Home"
        title="Casa ta, inteligentă și sub control de oriunde"
        subtitle="Ecosisteme care permit controlul și monitorizarea casei de pe smartphone, tabletă sau prin asistenți vocali — pentru confort, economie și siguranță."
      />

      {/* FEATURES */}
      <Section>
        <SectionHeading
          eyebrow="Funcționalități"
          title="Tot ce ține de o casă cu adevărat inteligentă"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {smartHomeFeatures.map((f, i) => (
            <FeatureCard key={f.title} icon={f.icon} title={f.title} index={i}>
              <ul className="space-y-2">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </FeatureCard>
          ))}
        </div>
      </Section>

      {/* CONTROL METHODS */}
      <Section className="bg-surface">
        <SectionHeading
          centered
          eyebrow="Control"
          title="Trei moduri de a controla totul"
          subtitle="La o singură comandă („Alexa, good night”) poți stinge luminile, încuia ușile și seta temperatura."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {controlMethods.map((m, i) => (
            <SectionReveal key={m.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-border bg-background p-6 text-center">
                <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <Icon name={m.icon} className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {m.title}
                </h3>
                <p className="text-sm text-muted">{m.text}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      {/* SCENARIOS */}
      <Section>
        <SectionHeading
          eyebrow="Scenarii reale"
          title="Situații cu care te poți identifica"
          subtitle="Pentru fiecare nevoie de zi cu zi, avem o soluție concretă."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {scenarios.map((s, i) => (
            <SectionReveal key={s.need} delay={(i % 2) * 0.08}>
              <div className="flex h-full gap-4 rounded-2xl border border-border bg-surface p-6">
                <div className="shrink-0 text-accent">
                  <MessageSquareQuote className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{s.need}</p>
                  <p className="mt-2 text-sm text-muted">{s.solution}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      {/* SCHEMA IMAGE */}
      <Section className="bg-surface">
        <SectionReveal>
          <div className="overflow-hidden rounded-3xl border border-border bg-background p-4 shadow-lg">
            <Image
              src="/img/casa-inteligenta-schema.png"
              alt="Schemă a unei case inteligente Miny"
              width={1200}
              height={700}
              className="mx-auto h-auto w-full max-w-4xl rounded-2xl object-contain"
            />
          </div>
        </SectionReveal>
      </Section>

      <CTASection />
    </>
  );
}
