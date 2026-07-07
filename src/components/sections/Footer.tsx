import { Link } from "@tanstack/react-router";
import { LanguageSwitcher } from "../site/LanguageSwitcher";
import { useI18n } from "@/lib/i18n";

const productLinks = [
  { hash: "apps", labelKey: "nav.apps" },
  { hash: "games", labelKey: "nav.games" },
  { hash: "gallery", labelKey: "nav.gallery" },
] as const;

const companyLinks = [
  { hash: "about", labelKey: "nav.about" },
  { hash: "contact", labelKey: "nav.contact" },
] as const;

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 pt-12 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-10">
          <FooterCol
            title={t("footer.product")}
            links={productLinks.map((l) => ({ hash: l.hash, label: t(l.labelKey) }))}
          />
          <FooterCol
            title={t("footer.company")}
            links={companyLinks.map((l) => ({ hash: l.hash, label: t(l.labelKey) }))}
          />
          <FooterCol
            title={t("footer.legal")}
            links={[
              { label: t("footer.privacy") },
              { label: t("footer.terms") },
            ]}
          />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {year} NOVA PLUS. {t("footer.rights")}
          </p>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { hash?: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-widest text-white">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            {l.hash ? (
              <Link
                to="/"
                hash={l.hash}
                className="text-sm text-muted-foreground transition hover:text-white"
              >
                {l.label}
              </Link>
            ) : (
              <span className="text-sm text-muted-foreground">{l.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
