import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { FastForward, Maximize, Pause, Play, Rewind, X } from "lucide-react";
import { GooglePlayIcon, googlePlayButtonClass } from "@/components/icons/GooglePlayIcon";
import { WhatsAppIcon, whatsappButtonClass } from "@/components/icons/WhatsAppIcon";
import { PageShell } from "@/components/layout/PageShell";
import { getAppById, isGalleryVideo, type GalleryItem } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";

const WHATSAPP = "https://wa.me/905344721108";

export const Route = createFileRoute("/apps/$id")({
  component: AppDetailPage,
  head: ({ params }) => {
    const app = getAppById(params.id);
    return {
      meta: [{ title: app ? `${app.id.toUpperCase()} — NOVA PLUS` : "App — NOVA PLUS" }],
    };
  },
});

function AppDetailPage() {
  const { id } = Route.useParams();
  const { t } = useI18n();
  const app = getAppById(id);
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

  if (!app) throw notFound();

  const gallery = "gallery" in app ? app.gallery : undefined;
  const transparent = "transparentImage" in app && app.transparentImage;
  const playStoreUrl = "playStoreUrl" in app ? app.playStoreUrl : undefined;
  const demoNoteKey = "demoNoteKey" in app ? app.demoNoteKey : undefined;

  return (
    <PageShell>
      <article className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            {transparent ? (
              <div className="relative overflow-hidden rounded-3xl bg-transparent">
                <img
                  src={app.image}
                  alt={t(app.nameKey)}
                  width={1024}
                  height={1024}
                  className="aspect-square w-full object-contain"
                />
              </div>
            ) : (
              <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${app.accent} p-1`}>
                <img
                  src={app.image}
                  alt={t(app.nameKey)}
                  width={1024}
                  height={1024}
                  className="aspect-square w-full rounded-[1.35rem] object-cover"
                />
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--nova-cyan)]">
              {t(app.typeKey)}
            </p>
            <h1 className="mt-3 font-display text-4xl font-black tracking-tight sm:text-5xl">
              <span className="text-gradient">{t(app.nameKey)}</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t(app.descKey)}
            </p>
            <div
              className={
                playStoreUrl
                  ? "mt-8 grid grid-cols-2 gap-2 sm:gap-3"
                  : "mt-8 flex flex-wrap items-center gap-x-3 gap-y-2"
              }
            >
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer noopener"
                className={whatsappButtonClass}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                {t("apps.cta")}
              </a>

              {playStoreUrl && (
                <a
                  href={playStoreUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={googlePlayButtonClass}
                >
                  <GooglePlayIcon className="h-4 w-4 shrink-0" />
                  {t("apps.googlePlay")}
                </a>
              )}

              {demoNoteKey && (
                <p className="text-sm font-medium leading-snug text-muted-foreground">{t(demoNoteKey)}</p>
              )}
            </div>

            {gallery && gallery.length > 0 && (
              <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-3">
                {gallery.map((item, idx) => (
                  <GalleryThumb
                    key={idx}
                    item={item}
                    label={t(app.nameKey)}
                    index={idx}
                    onOpen={() => setLightbox(idx)}
                  />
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
                  className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
                {isGalleryVideo(gallery[lightbox]) ? (
                  <VideoLightbox
                    item={gallery[lightbox]}
                    title={t(app.nameKey)}
                    onClose={closeLightbox}
                  />
                ) : (
                  <motion.img
                    key={lightbox}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    src={gallery[lightbox] as string}
                    alt={`${t(app.nameKey)} screenshot ${lightbox + 1}`}
                    className="max-h-[90vh] max-w-[95vw] cursor-zoom-out rounded-2xl object-contain shadow-2xl"
                    onClick={(e) => {
                      e.stopPropagation();
                      closeLightbox();
                    }}
                  />
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </PageShell>
  );
}

function GalleryThumb({
  item,
  label,
  index,
  onOpen,
}: {
  item: GalleryItem;
  label: string;
  index: number;
  onOpen: () => void;
}) {
  const isVideo = isGalleryVideo(item);
  const thumbSrc = isVideo ? item.poster : item;
  const ariaLabel = isVideo ? `${label} video` : `${label} screenshot ${index + 1}`;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={ariaLabel}
      className={`relative aspect-square overflow-hidden rounded-xl sm:rounded-2xl ${
        isVideo ? "cursor-pointer" : "cursor-zoom-in"
      }`}
    >
      <img
        src={thumbSrc}
        alt={ariaLabel}
        className="h-full w-full object-cover transition-opacity hover:opacity-90"
      />
      {isVideo && (
        <span className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors hover:bg-black/45">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black shadow-lg sm:h-14 sm:w-14">
            <Play className="ml-0.5 h-6 w-6 fill-current sm:h-7 sm:w-7" />
          </span>
        </span>
      )}
    </button>
  );
}

function VideoLightbox({
  item,
  title,
  onClose,
}: {
  item: { readonly type: "video"; readonly src: string; readonly poster: string };
  title: string;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => setPlaying(false));
    return () => {
      video.pause();
    };
  }, [item.src]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const skip = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    video.currentTime = Math.max(0, Math.min(duration, video.currentTime + seconds));
  };

  const toggleFullscreen = async () => {
    const container = containerRef.current;
    if (!container) return;
    if (!document.fullscreenElement) {
      await container.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      ref={containerRef}
      className="flex w-full max-w-5xl flex-col gap-3"
      onClick={(e) => e.stopPropagation()}
    >
      <video
        ref={videoRef}
        src={item.src}
        poster={item.poster}
        controls
        className="max-h-[78vh] w-full rounded-2xl bg-black object-contain shadow-2xl"
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={togglePlay}
      />
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => skip(-10)}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/10 px-4 text-sm font-medium text-white transition hover:bg-white/20"
          aria-label="Rewind 10 seconds"
        >
          <Rewind className="h-4 w-4" />
          -10s
        </button>
        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition hover:bg-white/90"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
        </button>
        <button
          type="button"
          onClick={() => skip(10)}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/10 px-4 text-sm font-medium text-white transition hover:bg-white/20"
          aria-label="Forward 10 seconds"
        >
          +10s
          <FastForward className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/10 px-4 text-sm font-medium text-white transition hover:bg-white/20"
          aria-label="Fullscreen"
        >
          <Maximize className="h-4 w-4" />
          Fullscreen
        </button>
      </div>
      <p className="text-center text-sm text-white/70">{title}</p>
    </motion.div>
  );
}
