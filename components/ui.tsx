import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { SectionReveal } from "./SectionReveal";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-content px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}) {
  return (
    <div className={`mb-12 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 sm:py-20">
        <SectionReveal>
          <span className="mb-3 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
            {eyebrow}
          </span>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{subtitle}</p>
        </SectionReveal>
      </div>
    </section>
  );
}

export function FeatureCard({
  icon,
  title,
  children,
  index = 0,
}: {
  icon: string;
  title: string;
  children: ReactNode;
  index?: number;
}) {
  return (
    <SectionReveal delay={index * 0.06}>
      <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <Icon name={icon} className="h-6 w-6" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
        <div className="text-sm text-muted">{children}</div>
      </div>
    </SectionReveal>
  );
}

export function CTASection({
  title = "Pregătit să-ți transformi spațiul?",
  subtitle = "Hai să proiectăm împreună soluția inteligentă potrivită nevoilor tale.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionReveal>
          <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center sm:px-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
            />
            <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight text-primary-fg sm:text-4xl">
              {title}
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-primary-fg/70">
              {subtitle}
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/automatizari/contact"
                className="rounded-full bg-accent px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-accent-hover"
              >
                Solicită consultanță
              </Link>
              <Link
                href="/automatizari/portofoliu"
                className="rounded-full border border-primary-fg/25 px-6 py-3 font-semibold text-primary-fg transition-colors duration-200 hover:bg-primary-fg/10"
              >
                Vezi portofoliul
              </Link>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
