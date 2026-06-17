import { motion } from "framer-motion";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import { useI18n } from "@/lib/i18n";
import { SectionHeader } from "./Apps";

const items = [
  { src: g1, alt: "Software development office", h: "row-span-2", w: 1024, ht: 1280 },
  { src: g2, alt: "Development team collaboration", h: "", w: 1280, ht: 896 },
  { src: g3, alt: "Engineer typing on keyboard", h: "", w: 1024, ht: 1024 },
  { src: g4, alt: "Creative design meeting", h: "", w: 1280, ht: 960 },
  { src: g5, alt: "Modern technology setup", h: "row-span-2", w: 1024, ht: 1280 },
];

export function Gallery() {
  const { t } = useI18n();
  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("gallery.eyebrow")} title={t("gallery.title")} subtitle={t("gallery.subtitle")} />

        {/* Mobile: swipe row. Tablet+: masonry-like grid. */}
        <div className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
          {items.map((it, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="relative aspect-[3/4] w-[80%] shrink-0 snap-center overflow-hidden rounded-3xl"
            >
              <img src={it.src} alt={it.alt} width={it.w} height={it.ht} loading="lazy" className="h-full w-full object-cover" />
            </motion.div>
          ))}
        </div>

        <div className="mt-14 hidden grid-cols-2 grid-rows-[repeat(4,180px)] gap-4 md:grid lg:grid-cols-4 lg:grid-rows-[repeat(2,260px)]">
          {items.map((it, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-3xl ${it.h}`}
            >
              <img
                src={it.src}
                alt={it.alt}
                width={it.w}
                height={it.ht}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
