import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { Logo } from "../site/Logo";
import { LanguageSwitcher } from "../site/LanguageSwitcher";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">{t("footer.tagline")}</p>
            <div className="mt-5 flex items-center gap-2">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-muted-foreground transition hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title={t("footer.product")} links={[
            { href: "#apps", label: t("nav.apps") },
            { href: "#games", label: t("nav.games") },
            { href: "#gallery", label: t("nav.gallery") },
          ]} />
          <FooterCol title={t("footer.company")} links={[
            { href: "#about", label: t("nav.about") },
            { href: "#contact", label: t("nav.contact") },
          ]} />
          <FooterCol title={t("footer.legal")} links={[
            { href: "#", label: t("footer.privacy") },
            { href: "#", label: t("footer.terms") },
          ]} />
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {year} NOVA PLUS. {t("footer.rights")}
          </p>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-widest text-white">{title}</h4>
      <ul className="mt-4 space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-sm text-muted-foreground transition hover:text-white">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
