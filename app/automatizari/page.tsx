import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Section, SectionHeading, FeatureCard, CTASection } from "@/components/ui";
import { SectionReveal } from "@/components/SectionReveal";
import { Icon } from "@/components/Icon";
import {
  endToEnd,
  solutionDomains,
  whyUs,
  clientLogosStrip,
  stats,
  site,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
        />
        <div className="mx-auto grid max-w-content items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
          <SectionReveal>
            <span className="mb-4 inline-block rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
              Din {site.foundedYear} · Inginerie & Automatizări
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Ecosisteme inteligente,{" "}
              <span className="text-accent">end-to-end</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Transformăm casele, clădirile comerciale și spațiile industriale
              în medii inteligente, eficiente energetic și sigure — de la
              proiectare până la mentenanță pe termen lung.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/automatizari/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-accent-hover"
              >
                Solicită consultanță <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/automatizari/solutii/smart-home"
                className="inline-flex items-center rounded-full border border-border bg-surface px-6 py-3 font-semibold text-foreground transition-colors duration-200 hover:text-accent"
              >
                Explorează soluțiile
              </Link>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-border shadow-xl">
                <Image
                  src="/img/smart-management.jpg"
                  alt="Sistem de management inteligent pentru casă"
                  width={720}
                  height={520}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* CLIENT STRIP */}
      <div className="border-b border-border bg-surface">
        <div className="mx-auto max-w-content px-4 py-8 sm:px-6">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-widest text-muted">
            Parteneri care ne-au acordat încredere
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {clientLogosStrip.map((c) => (
              <span
                key={c}
                className="text-lg font-semibold text-muted/70 transition-colors duration-200 hover:text-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* END-TO-END */}
      <Section>
        <SectionHeading
          centered
          eyebrow="Abordarea noastră"
          title="Un singur partener, de la idee la mentenanță"
          subtitle="„Smart” nu înseamnă doar dispozitive conectate — înseamnă confort, management eficient al resurselor și liniște sufletească."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {endToEnd.map((step, i) => (
            <SectionReveal key={step.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-accent font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mb-2 font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm text-muted">{step.text}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      {/* SOLUTION DOMAINS */}
      <Section className="bg-surface">
        <SectionHeading
          eyebrow="Domenii de expertiză"
          title="Soluții complete pentru fiecare tip de spațiu"
          subtitle="De la locuințe inteligente la infrastructură industrială și hotelieră."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutionDomains.map((d, i) => (
            <SectionReveal key={d.slug} delay={i * 0.06}>
              <Link
                href={`/automatizari/solutii/${d.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon name={d.icon} className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {d.title}
                </h3>
                <p className="flex-1 text-sm text-muted">{d.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  Află mai multe
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </Section>

      {/* STATS */}
      <Section>
        <div className="grid gap-6 rounded-3xl border border-border bg-surface p-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <SectionReveal key={s.label} delay={i * 0.06}>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent">{s.value}</div>
                <div className="mt-1 text-sm text-muted">{s.label}</div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      {/* WHY US */}
      <Section className="bg-surface">
        <SectionHeading
          eyebrow="De ce Miny"
          title="Încredere construită pe expertiză și transparență"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {whyUs.map((w, i) => (
            <FeatureCard key={w.title} icon={w.icon} title={w.title} index={i}>
              {w.text}
            </FeatureCard>
          ))}
        </div>
        <SectionReveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted">
            {[
              "Documentație tehnică completă",
              "Instruire în utilizare",
              "Mentenanță preventivă",
              "Integrare continuă a noilor tehnologii",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" /> {item}
              </span>
            ))}
          </div>
        </SectionReveal>
      </Section>

      <CTASection />
    </>
  );
}
