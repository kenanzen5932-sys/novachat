import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { getGameById } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";

const WHATSAPP = "https://wa.me/905344721108";

export const Route = createFileRoute("/games/$id")({
  component: GameDetailPage,
  head: ({ params }) => {
    const game = getGameById(params.id);
    return {
      meta: [{ title: game ? `${game.id.toUpperCase()} — NOVA PLUS` : "Game — NOVA PLUS" }],
    };
  },
});

function GameDetailPage() {
  const { id } = Route.useParams();
  const { t } = useI18n();
  const game = getGameById(id);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, closeLightbox]);

  if (!game) throw notFound();

  const gallery = "gallery" in game ? game.gallery : undefined;

  return (
    <PageShell>
      <article className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl">
            <img
              src={game.image}
              alt={t(game.nameKey)}
              width={1024}
              height={1024}
              className="aspect-square w-full object-cover"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--nova-cyan)]">
              {t("games.eyebrow")}
            </p>
            <h1 className="mt-3 font-display text-4xl font-black tracking-tight sm:text-5xl">
              <span className="text-gradient">{t(game.nameKey)}</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t(game.descKey)}
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="h-4 w-4" />
              {t("games.cta")}
            </a>

            {gallery && gallery.length > 0 && (
              <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-3">
                {gallery.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightbox(idx)}
                    aria-label={`${t(game.nameKey)} screenshot ${idx + 1}`}
                    className="relative aspect-square cursor-zoom-in overflow-hidden rounded-xl sm:rounded-2xl"
                  >
                    <img
                      src={src}
                      alt={`${t(game.nameKey)} screenshot ${idx + 1}`}
                      className="h-full w-full object-cover transition-opacity hover:opacity-90"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {lightbox !== null && gallery && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="lightbox-overlay fixed inset-0 flex items-center justify-center bg-black/90 p-4"
                onClick={closeLightbox}
                role="dialog"
                aria-modal="true"
              >
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
                <motion.img
                  key={lightbox}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  src={gallery[lightbox]}
                  alt={`${t(game.nameKey)} screenshot ${lightbox + 1}`}
                  className="max-h-[90vh] max-w-[95vw] cursor-zoom-out rounded-2xl object-contain shadow-2xl"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeLightbox();
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </PageShell>
  );
}
