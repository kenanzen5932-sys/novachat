import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { apps } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { SectionHeader } from "./SectionHeader";

export function Apps() {
  const { t } = useI18n();

  return (
    <section id="apps" className="relative pb-20 pt-10 sm:pb-24 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("apps.eyebrow")}
          title={t("apps.title.line1")}
          titleLine2={t("apps.title.line2")}
          subtitle={t("apps.subtitle")}
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-7">
          {apps.map((app, idx) => {
            const transparent = "transparentImage" in app && app.transparentImage;

            return (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/apps/$id"
                params={{ id: app.id }}
                className="group block h-full"
              >
                <article className="glass-strong relative h-full overflow-hidden rounded-3xl p-3 transition-transform duration-500 hover:-translate-y-1">
                  {!transparent && (
                    <div className={`absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br ${app.accent} opacity-30 blur-xl transition-opacity group-hover:opacity-60`} />
                  )}
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-transparent">
                    <img
                      src={app.image}
                      alt={t(app.nameKey)}
                      width={1024}
                      height={1024}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.06] ${
                        transparent ? "object-contain" : "object-cover"
                      }`}
                    />
                    {!transparent && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    )}
                  </div>
                  <div className="px-3 pt-5 pb-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--nova-cyan)]">
                      {t(app.typeKey)}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-black tracking-tight text-white">
                      {t(app.nameKey)}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {t(app.descKey)}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white transition group-hover:gap-3">
                      {t("detail.view")}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              </Link>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
