import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import { useI18n } from "@/lib/i18n";
import { SectionHeader } from "./SectionHeader";

const items = [
  { src: g2, alt: "Development team collaboration", w: 1280, ht: 896 },
  { src: g3, alt: "Engineer typing on keyboard", w: 1024, ht: 1024 },
  { src: g4, alt: "Creative design meeting", w: 1280, ht: 960 },
  { src: g5, alt: "Modern technology setup", w: 1024, ht: 1280 },
] as const;

export function Gallery() {
  const { t } = useI18n();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const open = useCallback((idx: number) => setLightbox(idx), []);
  const close = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close]);

  return (
    <section id="gallery" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("gallery.eyebrow")} title={t("gallery.title")} subtitle={t("gallery.subtitle")} />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {items.map((it, idx) => (
            <motion.button
              key={it.alt}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => open(idx)}
              aria-label={it.alt}
              className="group glass-strong relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-2xl p-1 sm:rounded-3xl sm:p-1.5"
            >
              <img
                src={it.src}
                alt={it.alt}
                width={it.w}
                height={it.ht}
                loading="lazy"
                className="h-full w-full rounded-[0.85rem] object-cover transition-transform duration-500 group-hover:scale-105 sm:rounded-[1.1rem]"
              />
              <div className="pointer-events-none absolute inset-0 rounded-[0.85rem] bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100 sm:rounded-[1.1rem]" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay fixed inset-0 flex items-center justify-center bg-black/90 p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={items[lightbox].alt}
          >
            <button
              type="button"
              onClick={close}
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
              src={items[lightbox].src}
              alt={items[lightbox].alt}
              className="max-h-[90vh] max-w-[95vw] cursor-zoom-out rounded-2xl object-contain shadow-2xl"
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
