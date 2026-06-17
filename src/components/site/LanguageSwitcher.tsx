import { useI18n, type Lang } from "@/lib/i18n";
import { Globe } from "lucide-react";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();
  const Btn = ({ l, label }: { l: Lang; label: string }) => (
    <button
      onClick={() => setLang(l)}
      aria-pressed={lang === l}
      className={`relative rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors ${
        lang === l ? "text-white" : "text-muted-foreground hover:text-white"
      }`}
    >
      {lang === l && (
        <span className="absolute inset-0 -z-10 rounded-full bg-brand-gradient shadow-glow" />
      )}
      {label}
    </button>
  );
  return (
    <div className={`glass inline-flex items-center gap-1 rounded-full p-1 pl-2.5 ${className}`}>
      <Globe className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
      <Btn l="en" label="EN" />
      <Btn l="tr" label="TR" />
    </div>
  );
}
