import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { nav, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-content gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Image
            src="/img/logo.png"
            alt={site.name}
            width={160}
            height={50}
            className="logo-invert mb-4 h-9 w-auto"
          />
          <p className="max-w-xs text-sm text-muted">{site.description}</p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Navigare</h3>
          <ul className="space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted transition-colors duration-150 hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-muted transition-colors duration-150 hover:text-accent"
              >
                <Mail className="h-4 w-4" /> {site.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-muted transition-colors duration-150 hover:text-accent"
              >
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-2 text-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {site.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-content px-4 py-5 sm:px-6">
          <p className="text-center text-xs text-muted">
            {site.legalName} · Reg. com. {site.regCom} · CIF {site.cif}
          </p>
          <p className="mt-1 text-center text-xs text-muted">
            © {new Date().getFullYear()} {site.name}. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
}
