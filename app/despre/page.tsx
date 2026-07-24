import type { Metadata } from "next";
import Image from "next/image";
import { Section, SectionHeading, FeatureCard, PageHero, CTASection } from "@/components/ui";
import { SectionReveal } from "@/components/SectionReveal";
import { whyUs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Despre noi",
  description:
    "Miny Smart Technologies — ecosistem integrat de inginerie, automatizări și tehnologie de ultimă generație, din 2018.",
};

export default function DesprePage() {
  return (
    <>
      <PageHero
        eyebrow="Cine suntem"
        title="Un ecosistem integrat de inginerie și tehnologie inteligentă"
        subtitle="Din 2018, misiunea noastră este să transformăm casele, clădirile comerciale și spațiile industriale în medii inteligente, eficiente energetic și sigure."
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionReveal>
            <div className="space-y-4 text-muted">
              <p>
                Tehnologia „Smart” nu înseamnă doar dispozitive conectate la
                internet — înseamnă confort sporit, un management eficient al
                resurselor și liniște sufletească.
              </p>
              <p>
                Ne remarcăm printr-o abordare completă,{" "}
                <strong className="text-foreground">end-to-end</strong>:
                proiectăm împreună cu clientul întregul sistem, oferim
                consultanță în alegerea echipamentelor, configurăm și instalăm
                profesional, apoi asigurăm suport și mentenanță pe termen lung.
              </p>
              <p>
                Expertiza noastră acoperă și implementarea de{" "}
                <strong className="text-foreground">
                  sisteme fotovoltaice complete
                </strong>
                , ajutând partenerii să facă tranziția către independența
                energetică și sustenabilitate.
              </p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <div className="overflow-hidden rounded-3xl border border-border shadow-lg">
              <Image
                src="/img/smart-tech-2.png"
                alt="Tehnologie inteligentă Miny Smart Technologies"
                width={640}
                height={480}
                className="h-full w-full object-cover"
              />
            </div>
          </SectionReveal>
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading eyebrow="De ce Miny" title="Ce ne diferențiază" />
        <div className="grid gap-6 md:grid-cols-3">
          {whyUs.map((w, i) => (
            <FeatureCard key={w.title} icon={w.icon} title={w.title} index={i}>
              {w.text}
            </FeatureCard>
          ))}
        </div>
      </Section>

      {/* Material educativ (secț. 9) */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionReveal>
            <div className="overflow-hidden rounded-3xl border border-border bg-surface p-4 shadow-lg">
              <Image
                src="/img/system-overview.png"
                alt="Diagramă generală a automatizării locuinței"
                width={640}
                height={420}
                className="h-full w-full rounded-2xl object-contain"
              />
            </div>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <SectionHeading
              eyebrow="Context"
              title="Ce este automatizarea locuinței"
            />
            <div className="space-y-4 text-muted">
              <p>
                Automatizarea locuinței (domotica) monitorizează și controlează
                atribute precum iluminatul, clima, sistemele de divertisment și
                aparatele electrocasnice — inclusiv securitatea casei. Conectate
                la Internet, dispozitivele devin parte a Internetului Lucrurilor
                (IoT).
              </p>
              <p>
                De obicei, sistemele conectează dispozitivele la un hub central
                („gateway”), controlabil prin terminale pe perete,
                tablete/desktop, aplicație mobilă sau interfață web accesibilă de
                la distanță.
              </p>
            </div>
          </SectionReveal>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
