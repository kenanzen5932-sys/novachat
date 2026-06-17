import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import greedy from "@/assets/game-greedy.jpg";
import fruit from "@/assets/game-fruit.jpg";
import zabu from "@/assets/game-zabu.jpg";
import { useI18n } from "@/lib/i18n";
import { SectionHeader } from "./Apps";

const WHATSAPP = "https://wa.me/905555555555";

export function Games() {
  const { t } = useI18n();
  const games = [
    { id: "greedy", image: greedy, nameKey: "game.greedy.name", descKey: "game.greedy.desc", accent: "from-pink-500 to-fuchsia-500" },
    { id: "fruit", image: fruit, nameKey: "game.fruit.name", descKey: "game.fruit.desc", accent: "from-amber-400 to-rose-500" },
    { id: "zabu", image: zabu, nameKey: "game.zabu.name", descKey: "game.zabu.desc", accent: "from-amber-300 to-sky-500" },
  ] as const;

  return (
    <section id="games" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 [background:radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_oklch,var(--nova-purple)_22%,transparent),transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("games.eyebrow")} title={t("games.title")} subtitle={t("games.subtitle")} />

        <div className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-7 md:overflow-visible">
          {games.map((g, idx) => (
            <motion.article
              key={g.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative w-[85%] shrink-0 snap-center md:w-auto"
            >
              <div className="glass-strong relative overflow-hidden rounded-3xl p-3 transition-transform duration-500 hover:-translate-y-1">
                <div className={`absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br ${g.accent} opacity-30 blur-xl transition-opacity group-hover:opacity-60`} />
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <img
                    src={g.image}
                    alt={t(g.nameKey)}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                </div>
                <div className="px-3 pt-5 pb-4">
                  <h3 className="font-display text-xl font-black tracking-tight text-white">
                    {t(g.nameKey)}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t(g.descKey)}</p>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {t("games.cta")}
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
