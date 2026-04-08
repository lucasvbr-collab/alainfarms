"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

export function ContactForm() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Al Ain Farms Canada] ${company || "Inquiry"} (${locale})`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\n\n${message}`,
    );
    window.location.href = `mailto:customercare@alainfarms.com?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl space-y-5 rounded-2xl border border-navy/10 bg-cream/50 p-8"
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-navy">
          {t("name")}
        </label>
        <input
          id="name"
          name="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-lg border border-navy/15 px-4 py-2.5 text-ink focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-navy">
          {t("email")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border border-navy/15 px-4 py-2.5 text-ink focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy"
        />
      </div>
      <div>
        <label
          htmlFor="company"
          className="block text-sm font-medium text-navy"
        >
          {t("company")}
        </label>
        <input
          id="company"
          name="company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="mt-1 w-full rounded-lg border border-navy/15 px-4 py-2.5 text-ink focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-navy"
        >
          {t("message")}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-lg border border-navy/15 px-4 py-2.5 text-ink focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-navy py-3 text-sm font-semibold text-white transition hover:bg-navy/90"
      >
        {t("submit")}
      </button>
      <p className="text-center text-xs text-muted">{t("hint")}</p>
    </form>
  );
}
