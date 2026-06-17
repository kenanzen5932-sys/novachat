import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Particles } from "../site/Particles";
import { useI18n } from "@/lib/i18n";

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="hero-glow absolute inset-0 -z-10" aria-hidden />
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden />
      <Particles />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-[color:var(--nova-cyan)]" />
            {t("hero.eyebrow")}
          </span>

          <h1 className="mt-6 font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block">{t("hero.title.line1")}</span>
            <span className="text-gradient block">{t("hero.title.line2")}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {t("hero.subtitle")}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#apps"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
            >
              {t("hero.cta.primary")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t("hero.cta.secondary")}
            </a>
          </div>

          <div className="mx-auto mt-12 grid max-w-md grid-cols-2 gap-3 text-left">
            <Badge value="6+" label={t("hero.badge.products")} />
            <Badge value="99.9%" label={t("hero.badge.uptime")} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Badge({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass rounded-2xl px-4 py-3">
      <div className="font-display text-2xl font-bold text-white">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
