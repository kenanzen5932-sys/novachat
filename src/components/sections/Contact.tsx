import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Clock, MessageCircle, Send, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SectionHeader } from "./Apps";

const WHATSAPP = "https://wa.me/905555555555";
const EMAIL = "hello@novaplus.studio";

export function Contact() {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 [background:radial-gradient(ellipse_60%_50%_at_50%_100%,color-mix(in_oklch,var(--nova-blue)_25%,transparent),transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("contact.eyebrow")} title={t("contact.title")} subtitle={t("contact.subtitle")} />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="glass-strong relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[color:var(--nova-blue)]/30 blur-3xl" />
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer noopener"
                className="group relative flex items-center gap-3 rounded-2xl bg-brand-gradient p-4 text-white shadow-glow transition-transform hover:scale-[1.02]"
              >
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                  <MessageCircle className="h-5 w-5" />
                  <span className="absolute inset-0 -z-10 rounded-xl bg-white/20 animate-pulse-glow" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-white/80">WhatsApp</span>
                  <span className="block font-display text-base font-bold">{t("contact.whatsapp")}</span>
                </span>
              </a>

              <ul className="mt-6 space-y-4">
                <Info icon={Mail} label={t("contact.email")} value={EMAIL} href={`mailto:${EMAIL}`} />
                <Info icon={MapPin} label={t("contact.location")} value={t("contact.location.value")} />
                <Info icon={Clock} label={t("contact.hours")} value={t("contact.hours.value")} />
              </ul>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 4000);
              (e.target as HTMLFormElement).reset();
            }}
            className="glass-strong relative rounded-3xl p-6 sm:p-8 lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field name="name" label={t("contact.form.name")} />
              <Field name="email" type="email" label={t("contact.form.email")} />
              <div className="sm:col-span-2">
                <Field name="subject" label={t("contact.form.subject")} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {t("contact.form.message")}
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[color:var(--nova-blue)] focus:ring-2 focus:ring-[color:var(--nova-blue)]/30"
                />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-xs text-muted-foreground">{sent ? t("contact.form.sent") : "\u00A0"}</p>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
              >
                {sent ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                {t("contact.form.submit")}
              </button>
            </div>
          </motion.form>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-gradient shadow-glow sm:bottom-7 sm:right-7"
      >
        <span className="absolute inset-0 rounded-full bg-brand-gradient opacity-60 animate-pulse-glow" />
        <MessageCircle className="relative h-6 w-6 text-white" />
      </a>
    </section>
  );
}

function Info({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] p-3 transition hover:bg-white/[0.06]">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5">
        <Icon className="h-4 w-4 text-[color:var(--nova-cyan)]" />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
        <span className="block truncate text-sm font-medium text-white">{value}</span>
      </span>
    </div>
  );
  return <li>{href ? <a href={href}>{content}</a> : content}</li>;
}

function Field({ name, label, type = "text" }: { name: string; label: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[color:var(--nova-blue)] focus:ring-2 focus:ring-[color:var(--nova-blue)]/30"
      />
    </div>
  );
}
