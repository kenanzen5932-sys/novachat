import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "tr";

type Dict = Record<string, string>;

const en: Dict = {
  "nav.apps": "Apps",
  "nav.games": "Games",
  "nav.gallery": "Gallery",
  "nav.about": "About",
  "nav.contact": "Contact",
  "nav.cta": "Get in touch",

  "hero.eyebrow": "NOVA PLUS — Software Studio",
  "hero.title.line1": "Nova Plus",
  "hero.title.line2": "Voice Group Chat",
  "hero.subtitle":
    "We design and engineer high-performance mobile applications, voice communication systems, and modern digital products for the next generation.",
  "hero.cta.primary": "Explore our work",
  "hero.cta.secondary": "Talk to us",
  "hero.badge.products": "Products in production",
  "hero.badge.uptime": "Voice uptime",

  "apps.eyebrow": "Featured products",
  "apps.title.line1": "Voice Group Chat",
  "apps.title.line2": "Applications",
  "apps.subtitle": "Three flagship apps powering live audio communities around the world.",
  "apps.cta": "WhatsApp",
  "apps.googlePlay": "Get it on Google Play",
  "apps.prev": "Previous app",
  "apps.next": "Next app",

  "app.zabu.name": "ZABU CHAT",
  "app.zabu.type": "Voice Group Chat Application",
  "app.zabu.desc":
    "Real-time voice communities with seamless communication, modern rooms, and a high-quality audio experience.",
  "app.zabu.demo": "Contact us for a demo",

  "app.loca.name": "LOCA CHAT",
  "app.loca.type": "Social Voice Chat Platform",
  "app.loca.desc": "Connecting people worldwide through immersive social voice experiences.",

  "app.niva.name": "NIVA CHAT",
  "app.niva.type": "Next-generation Voice Community App",
  "app.niva.desc": "Next-generation social communication designed for modern digital communities.",

  "games.eyebrow": "Chance game projects",
  "games.title": "Chance games for group chat",
  "games.subtitle":
    "Explore our chance games that can be integrated into your voice group chat applications",
  "games.cta": "Contact via WhatsApp",

  "game.greedy.name": "GREEDY PINK",
  "game.greedy.desc": "A colorful premium slot experience with immersive visual design.",
  "game.fruit.name": "FRUIT PARTY",
  "game.fruit.desc": "A cheerful and dynamic slot game experience with modern graphics.",
  "game.zabu.name": "ZABU SLOT",
  "game.zabu.desc": "A next-generation digital slot experience crafted with premium design.",

  "gallery.eyebrow": "Inside the studio",
  "gallery.title": "Where the work happens",
  "gallery.subtitle":
    "A glimpse of our office, team and the environment that fuels our craft.",

  "about.eyebrow": "About NOVA PLUS",
  "about.title": "A software studio building what comes next.",
  "about.body":
    "NOVA PLUS is a professional software company focused on developing innovative mobile applications, voice communication technologies and advanced digital solutions. We blend modern engineering with luxury product design to ship work that feels effortless and lasts.",
  "about.point1.title": "Experience that shows",
  "about.point1.desc": "Years of shipping production apps for live audio and gaming.",
  "about.point2.title": "Modern technology",
  "about.point2.desc": "React, native mobile, realtime audio infrastructure and AI.",
  "about.point3.title": "Refined process",
  "about.point3.desc": "Design-led, performance-obsessed, shipped on schedule.",
  "about.point4.title": "Innovation focused",
  "about.point4.desc": "Always one release ahead of the category.",

  "stats.apps": "Mobile applications developed",
  "stats.products": "Digital products created",
  "stats.clients": "Happy clients",
  "stats.years": "Years of experience",

  "contact.eyebrow": "Get in touch",
  "contact.title": "Let's build something extraordinary.",
  "contact.subtitle":
    "Tell us about your project. We respond to every message within one business day.",
  "contact.whatsapp": "Chat on WhatsApp",
  "contact.email": "Email",
  "contact.location": "Location",
  "contact.hours": "Business hours",
  "contact.hours.value": "Mon – Fri · 09:00 – 19:00",
  "contact.location.value": "Istanbul, Türkiye",
  "contact.form.name": "Your name",
  "contact.form.email": "Email address",
  "contact.form.subject": "Subject",
  "contact.form.message": "Tell us about your project",
  "contact.form.submit": "Send message",
  "contact.form.sent": "Thanks — we'll be in touch shortly.",

  "footer.tagline": "Building the future of digital experiences.",
  "footer.product": "Product",
  "footer.company": "Company",
  "footer.legal": "Legal",
  "footer.rights": "All rights reserved.",
  "footer.privacy": "Privacy",
  "footer.terms": "Terms",

  "detail.back": "Back to home",
  "detail.view": "View details",
};

const tr: Dict = {
  "nav.apps": "Uygulamalar",
  "nav.games": "Oyunlar",
  "nav.gallery": "Galeri",
  "nav.about": "Hakkımızda",
  "nav.contact": "İletişim",
  "nav.cta": "İletişime geç",

  "hero.eyebrow": "NOVA PLUS — Yazılım Stüdyosu",
  "hero.title.line1": "Nova Plus",
  "hero.title.line2": "Sesli Grup Sohbeti",
  "hero.subtitle":
    "Yüksek performanslı mobil uygulamalar, sesli iletişim sistemleri ve yeni nesil dijital ürünler tasarlayıp geliştiriyoruz.",
  "hero.cta.primary": "Çalışmalarımızı keşfet",
  "hero.cta.secondary": "Bizimle konuş",
  "hero.badge.products": "Yayında ürün",
  "hero.badge.uptime": "Ses çalışma süresi",

  "apps.eyebrow": "Öne çıkan ürünler",
  "apps.title.line1": "Sesli Grup Sohbeti",
  "apps.title.line2": "Uygulamalarımız",
  "apps.subtitle": "Dünya çapında canlı ses topluluklarını güçlendiren üç amiral uygulama.",
  "apps.cta": "WhatsApp",
  "apps.googlePlay": "Google Play'den İndir",
  "apps.prev": "Önceki uygulama",
  "apps.next": "Sonraki uygulama",

  "app.zabu.name": "ZABU CHAT",
  "app.zabu.type": "Sesli Grup Sohbet Uygulaması",
  "app.zabu.desc":
    "Kesintisiz iletişim, modern odalar ve yüksek kaliteli ses deneyimiyle gerçek zamanlı sesli topluluklar.",
  "app.zabu.demo": "Demo için iletişime geçiniz",

  "app.loca.name": "LOCA CHAT",
  "app.loca.type": "Sosyal Sesli Sohbet Platformu",
  "app.loca.desc": "İnsanları sürükleyici sosyal ses deneyimleri ile dünya çapında birbirine bağlıyor.",

  "app.niva.name": "NIVA CHAT",
  "app.niva.type": "Yeni Nesil Sesli Topluluk Uygulaması",
  "app.niva.desc": "Modern dijital topluluklar için tasarlanmış yeni nesil sosyal iletişim.",

  "games.eyebrow": "Şans Oyun Projeleri",
  "games.title": "Grup sohbeti için üretilen şans oyunları",
  "games.subtitle":
    "Sesli grup sohbeti uygulamalarınıza entegre edilecek şans oyunlarımızı da inceleyebilirsiniz",
  "games.cta": "WhatsApp ile iletişime geç",

  "game.greedy.name": "GREEDY PINK",
  "game.greedy.desc": "Sürükleyici görsel tasarımıyla renkli ve premium bir slot deneyimi.",
  "game.fruit.name": "FRUIT PARTY",
  "game.fruit.desc": "Modern grafiklerle neşeli ve dinamik bir slot oyunu deneyimi.",
  "game.zabu.name": "ZABU SLOT",
  "game.zabu.desc": "Premium tasarımla hazırlanmış yeni nesil dijital slot deneyimi.",

  "gallery.eyebrow": "Stüdyodan",
  "gallery.title": "İşin doğduğu yer",
  "gallery.subtitle":
    "Ofisimiz, ekibimiz ve üretimimizi besleyen ortamımızdan bir kesit.",

  "about.eyebrow": "NOVA PLUS Hakkında",
  "about.title": "Geleceği inşa eden bir yazılım stüdyosu.",
  "about.body":
    "NOVA PLUS; yenilikçi mobil uygulamalar, sesli iletişim teknolojileri ve ileri dijital çözümler geliştiren profesyonel bir yazılım şirketidir. Modern mühendisliği lüks ürün tasarımıyla harmanlayarak sade ve kalıcı işler ortaya çıkarıyoruz.",
  "about.point1.title": "Kanıtlanmış tecrübe",
  "about.point1.desc": "Canlı ses ve oyun alanında yıllara dayanan üretim deneyimi.",
  "about.point2.title": "Modern teknoloji",
  "about.point2.desc": "React, native mobil, gerçek zamanlı ses altyapısı ve yapay zekâ.",
  "about.point3.title": "Rafine süreç",
  "about.point3.desc": "Tasarım odaklı, performans takıntılı, zamanında teslim.",
  "about.point4.title": "Yenilik odaklı",
  "about.point4.desc": "Kategorinin daima bir adım önünde.",

  "stats.apps": "Geliştirilen mobil uygulama",
  "stats.products": "Üretilen dijital ürün",
  "stats.clients": "Mutlu müşteri",
  "stats.years": "Yıllık deneyim",

  "contact.eyebrow": "İletişim",
  "contact.title": "Birlikte olağanüstü bir şey inşa edelim.",
  "contact.subtitle":
    "Projeni anlat. Her mesaja bir iş günü içinde dönüş yapıyoruz.",
  "contact.whatsapp": "WhatsApp'tan yaz",
  "contact.email": "E-posta",
  "contact.location": "Konum",
  "contact.hours": "Çalışma saatleri",
  "contact.hours.value": "Pzt – Cum · 09:00 – 19:00",
  "contact.location.value": "İstanbul, Türkiye",
  "contact.form.name": "Adınız",
  "contact.form.email": "E-posta adresi",
  "contact.form.subject": "Konu",
  "contact.form.message": "Projenizden bahsedin",
  "contact.form.submit": "Mesaj gönder",
  "contact.form.sent": "Teşekkürler — kısa süre içinde size döneceğiz.",

  "footer.tagline": "Dijital deneyimlerin geleceğini inşa ediyoruz.",
  "footer.product": "Ürün",
  "footer.company": "Şirket",
  "footer.legal": "Yasal",
  "footer.rights": "Tüm hakları saklıdır.",
  "footer.privacy": "Gizlilik",
  "footer.terms": "Şartlar",

  "detail.back": "Ana sayfaya dön",
  "detail.view": "Detayları gör",
};

const dicts: Record<Lang, Dict> = { en, tr };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  // Default ALWAYS English on entry (no persistence on first load).
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang: (l) => setLangState(l),
      t: (k) => dicts[lang][k] ?? dicts.en[k] ?? k,
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
