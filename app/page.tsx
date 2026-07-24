import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { Icon } from "@/components/Icon";
import { brands, site } from "@/lib/content";

export default function Landing() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-40 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
        />
        <div className="mx-auto max-w-content px-4 py-20 text-center sm:px-6 sm:py-28">
          <SectionReveal>
            <span className="mb-5 inline-block rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
              Din {site.foundedYear} · Grupul Miny
            </span>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              O singură echipă, <span className="text-accent">două direcții</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
              Inginerie și tehnologie de ultimă generație, alături de design și
              creație. Alege direcția care te interesează.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* BRAND CHOOSER */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-content gap-6 px-4 sm:px-6 md:grid-cols-2">
          {brands.map((brand, i) => (
            <SectionReveal key={brand.slug} delay={i * 0.08}>
              <Link
                href={brand.href}
                className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-8 transition-all duration-200 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl sm:p-10 ${
                  brand.available ? "" : "opacity-90"
                }`}
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <Icon name={brand.icon} className="h-7 w-7" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {brand.kicker}
                </span>
                <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                  {brand.name}
                </h2>
                <p className="mt-3 flex-1 text-muted">{brand.description}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent">
                  {brand.cta}
                  {brand.available && (
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  )}
                </span>
                {!brand.available && (
                  <span className="absolute right-6 top-6 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted">
                    În curând
                  </span>
                )}
              </Link>
            </SectionReveal>
          ))}
        </div>
      </section>
    </>
  );
}
