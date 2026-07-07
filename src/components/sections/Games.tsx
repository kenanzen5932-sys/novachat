import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { games } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { SectionHeader } from "./SectionHeader";

export function Games() {
  const { t } = useI18n();

  return (
    <section id="games" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("games.eyebrow")} title={t("games.title")} subtitle={t("games.subtitle")} />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-7">
          {games.map((g, idx) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/games/$id"
                params={{ id: g.id }}
                className="group block h-full"
              >
                <article className="relative h-full bg-transparent">
                  <div className="relative aspect-square overflow-hidden rounded-2xl sm:rounded-3xl">
                    <img
                      src={g.image}
                      alt={t(g.nameKey)}
                      width={1024}
                      height={1024}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="glass mt-4 rounded-2xl px-4 py-4 sm:px-5 sm:py-5">
                    <h3 className="font-display text-xl font-black tracking-tight text-white">
                      {t(g.nameKey)}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {t(g.descKey)}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-white">
                      {t("detail.view")}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
