import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/sections/Hero";
import { Apps } from "@/components/sections/Apps";
import { Games } from "@/components/sections/Games";
import { Gallery } from "@/components/sections/Gallery";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NOVA PLUS — Building the Future of Digital Experiences" },
      {
        name: "description",
        content:
          "NOVA PLUS is a premium software studio building high-performance mobile applications, voice communication systems, and modern digital products.",
      },
      { property: "og:title", content: "NOVA PLUS — Building the Future of Digital Experiences" },
      {
        property: "og:description",
        content:
          "Premium mobile apps, voice chat platforms and casino game projects crafted by the NOVA PLUS studio.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#080808" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <I18nProvider>
      <div className="dark relative isolate min-h-screen overflow-x-hidden bg-background text-foreground">
        <div className="hero-glow pointer-events-none fixed inset-0 z-0" aria-hidden />
        <div className="grid-bg pointer-events-none fixed inset-0 z-0 opacity-60" aria-hidden />
        <Nav />
        <main className="relative z-10">
          <Hero />
          <Apps />
          <Games />
          <Gallery />
          <About />
          <Contact />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </I18nProvider>
  );
}
