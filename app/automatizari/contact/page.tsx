import type { Metadata } from "next";
import { Mail, Phone, Clock } from "lucide-react";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactează Miny Smart Technologies pentru consultanță, ofertă sau suport. Suntem alături de tine end-to-end.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Hai să construim ceva inteligent împreună"
        subtitle="Spune-ne despre proiectul tău și îți răspundem cu o soluție adaptată nevoilor tale."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-content gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
          {/* Info */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="mb-4 text-lg font-semibold text-foreground">
                Date de contact
              </h2>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Mail className="h-5 w-5" />
                  </span>
                  <a href={`mailto:${site.email}`} className="text-foreground hover:text-accent">
                    {site.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Phone className="h-5 w-5" />
                  </span>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-foreground hover:text-accent">
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Clock className="h-5 w-5" />
                  </span>
                  <span className="text-foreground">Suport & mentenanță 24/7</span>
                </li>
              </ul>
            </div>
            <p className="text-sm text-muted">
              Rămânem alături de tine și după instalare — pentru întrebări,
              upgrade-uri, garanție și integrarea continuă a noilor tehnologii.
            </p>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
