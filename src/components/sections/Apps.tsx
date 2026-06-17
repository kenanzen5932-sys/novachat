import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import zabu from "@/assets/app-zabu.jpg";
import loca from "@/assets/app-loca.jpg";
import niva from "@/assets/app-niva.jpg";
import { useI18n } from "@/lib/i18n";

const WHATSAPP = "https://wa.me/905555555555";

export function Apps() {
  const { t } = useI18n();
  const apps = [
    { id: "zabu", image: zabu, nameKey: "app.zabu.name", typeKey: "app.zabu.type", descKey: "app.zabu.desc" },
    { id: "loca", image: loca, nameKey: "app.loca.name", typeKey: "app.loca.type", descKey: "app.loca.desc" },
    { id: "niva", image: niva, nameKey: "app.niva.name", typeKey: "app.niva.type", descKey: "app.niva.desc" },
  ] as const;

  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((n: number) => setI((p) => (p + n + apps.length) % apps.length), [apps.length]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((p) => (p + 1) % apps.length), 6000);
    return () => clearInterval(id);
  }, [paused, apps.length]);

  const active = apps[i];

  return (
    <section id="apps" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("apps.eyebrow")} title={t("apps.title")} subtitle={t("apps.subtitle")} />

        <div
          className="glass-strong relative mt-14 overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current == null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-[color:var(--nova-purple)]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-10 h-72 w-72 rounded-full bg-[color:var(--nova-blue)]/30 blur-3xl" />

          <div className="grid items-center gap-10 lg:grid-cols-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={`txt-${active.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5 }}
                className="order-2 lg:order-1"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--nova-cyan)]">
                  {t(active.typeKey)}
                </div>
                <h3 className="mt-3 font-display text-3xl font-black sm:text-5xl">
                  <span className="text-gradient">{t(active.nameKey)}</span>
                </h3>
                <p className="mt-4 max-w-lg text-base text-muted-foreground sm:text-lg">{t(active.descKey)}</p>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group mt-7 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t("apps.cta")}
                </a>

                <div className="mt-8 flex items-center gap-3">
                  <button
                    onClick={() => go(-1)}
                    className="glass inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/10"
                    aria-label={t("apps.prev")}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => go(1)}
                    className="glass inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/10"
                    aria-label={t("apps.next")}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <div className="ml-3 flex items-center gap-1.5">
                    {apps.map((a, idx) => (
                      <button
                        key={a.id}
                        onClick={() => setI(idx)}
                        aria-label={`Go to ${a.id}`}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === i ? "w-8 bg-brand-gradient" : "w-3 bg-white/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="order-1 lg:order-2">
              <div className="relative mx-auto aspect-square w-full max-w-md">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`img-${active.id}`}
                    src={active.image}
                    alt={`${t(active.nameKey)} preview`}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.94, rotate: 4 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full rounded-3xl object-cover shadow-glow"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--nova-cyan)]">
        {eyebrow}
      </div>
      <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-5xl">
        <span className="text-gradient">{title}</span>
      </h2>
      {subtitle && <p className="mt-4 text-base text-muted-foreground sm:text-lg">{subtitle}</p>}
    </div>
  );
}
