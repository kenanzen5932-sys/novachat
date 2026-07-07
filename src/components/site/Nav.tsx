import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useI18n } from "@/lib/i18n";

const links = [
  { hash: "apps", key: "nav.apps" },
  { hash: "games", key: "nav.games" },
  { hash: "gallery", key: "nav.gallery" },
  { hash: "about", key: "nav.about" },
  { hash: "contact", key: "nav.contact" },
] as const;

export function Nav() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-[99999] w-full py-3 transition-all duration-300 ${
        scrolled ? "nav-scrolled" : "bg-transparent"
      }`}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-2.5">
          <Logo className="absolute left-[47%] -translate-x-1/2 md:static md:col-start-1 md:translate-x-0 md:justify-self-start" />

          <nav
            className="col-start-2 hidden items-center justify-center gap-1 md:flex"
            aria-label="Primary"
          >
            {links.map((l) => (
              <Link
                key={l.hash}
                to="/"
                hash={l.hash}
                className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-white"
              >
                {t(l.key)}
              </Link>
            ))}
          </nav>

          <div className="col-start-3 hidden items-center justify-end gap-3 md:flex">
            <LanguageSwitcher />
            <Link
              to="/"
              hash="contact"
              className="rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
            >
              {t("nav.cta")}
            </Link>
          </div>

          <button
            type="button"
            className="col-start-3 ml-auto inline-flex h-9 w-9 items-center justify-center justify-self-end rounded-full bg-white/5 text-white md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="relative mx-4 mt-2 md:hidden">
          <div className="rounded-3xl border border-white/10 bg-background/80 p-4 backdrop-blur-xl">
            <nav className="flex flex-col" aria-label="Mobile">
              {links.map((l) => (
                <Link
                  key={l.hash}
                  to="/"
                  hash={l.hash}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:text-white"
                >
                  {t(l.key)}
                </Link>
              ))}
            </nav>
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
              <LanguageSwitcher />
              <Link
                to="/"
                hash="contact"
                onClick={() => setOpen(false)}
                className="rounded-full bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-glow"
              >
                {t("nav.cta")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
