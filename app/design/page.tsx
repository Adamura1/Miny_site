import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PenTool } from "lucide-react";

export const metadata: Metadata = {
  title: "Miny Pro Design",
  description:
    "Miny Pro Design — servicii de design și identitate vizuală. Secțiune în lucru.",
};

export default function DesignPage() {
  return (
    <section className="relative mx-auto flex min-h-[70vh] max-w-content flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
        <PenTool className="h-8 w-8" />
      </div>
      <span className="relative text-xs font-semibold uppercase tracking-wide text-accent">
        Design & Creație
      </span>
      <h1 className="relative mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Miny Pro Design
      </h1>
      <p className="relative mt-5 max-w-xl text-lg text-muted">
        Lucrăm la această secțiune. În curând vei găsi aici serviciile noastre
        de design și identitate vizuală.
      </p>
      <Link
        href="/"
        className="relative mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 font-semibold text-foreground transition-colors duration-200 hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" /> Înapoi la pagina principală
      </Link>
    </section>
  );
}
