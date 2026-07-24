import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Section, SectionHeading, FeatureCard, PageHero, CTASection } from "@/components/ui";
import { SectionReveal } from "@/components/SectionReveal";
import { horecaFeatures } from "@/lib/content";

export const metadata: Metadata = {
  title: "Management Hotelier & Software Custom (HoReCa)",
  description:
    "Soluții complete pentru ospitalitate: self check-in 100% digital, integrare Booking/Airbnb și acces prin cod PIN/QR.",
};

export default function HorecaPage() {
  return (
    <>
      <PageHero
        eyebrow="HoReCa"
        title="Management hotelier inteligent, de la rezervare la check-out"
        subtitle="Integrăm hardware de securitate cu software de management, pentru o experiență 100% digitală a oaspeților."
      />

      <Section>
        <SectionHeading
          eyebrow="Capabilități"
          title="Un flux complet, automatizat"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {horecaFeatures.map((f, i) => (
            <FeatureCard key={f.title} icon={f.icon} title={f.title} index={i}>
              {f.text}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionReveal>
          <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-background p-8 text-center">
            <span className="mb-3 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              Exemplu de succes
            </span>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Hotel Paradise Geamăna
            </h2>
            <p className="mt-4 text-muted">
              Implementare integrală a unei platforme centralizate pentru
              rezervări și acces digital, cu generare automată a codurilor de
              acces valabile doar pe durata șederii.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
              {[
                "Acces prin poarta pietonală",
                "Ușa principală a hotelului",
                "Camera rezervată",
                "Oprire automată A/C la fereastră deschisă",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> {item}
                </span>
              ))}
            </div>
          </div>
        </SectionReveal>
      </Section>

      <CTASection
        title="Digitalizează-ți unitatea de cazare"
        subtitle="De la self check-in la integrarea cu platformele turistice — construim soluția potrivită."
      />
    </>
  );
}
