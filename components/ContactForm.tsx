"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

type Status = "idle" | "sent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Front-end demo: back-end/email de conectat ulterior (ex. Formspree / route handler).
    setStatus("sent");
  }

  const fieldClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/70 transition-colors duration-200 focus:border-accent";

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface p-10 text-center">
        <CheckCircle2 className="mb-4 h-12 w-12 text-accent" />
        <h3 className="text-xl font-semibold text-foreground">
          Mulțumim pentru mesaj!
        </h3>
        <p className="mt-2 text-muted">
          Te vom contacta în cel mai scurt timp posibil.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
            Nume
          </label>
          <input id="name" name="name" required className={fieldClass} placeholder="Numele tău" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
            Telefon
          </label>
          <input id="phone" name="phone" type="tel" className={fieldClass} placeholder="07xx xxx xxx" />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
          Email
        </label>
        <input id="email" name="email" type="email" required className={fieldClass} placeholder="email@exemplu.ro" />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
          Mesaj
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${fieldClass} resize-y`}
          placeholder="Spune-ne despre proiectul tău..."
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-accent-hover cursor-pointer"
      >
        Trimite mesajul <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
