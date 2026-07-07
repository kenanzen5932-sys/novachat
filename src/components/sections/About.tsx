import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Rocket, Cpu, Workflow, Lightbulb } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SectionHeader } from "./SectionHeader";

function useCount(target: number, run: boolean, duration = 1600) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);
  return v;
}

function Stat({ value, suffix, labelKey }: { value: number; suffix?: string; labelKey: string }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const n = useCount(value, inView);
  return (
    <div ref={ref} className="glass rounded-3xl p-6">
      <div className="font-display text-4xl font-black sm:text-5xl">
        <span className="text-gradient">{n.toLocaleString()}{suffix}</span>
      </div>
      <div className="mt-2 text-sm text-muted-foreground">{t(labelKey)}</div>
    </div>
  );
}

export function About() {
  const { t } = useI18n();
  const points = [
    { Icon: Rocket, k: "about.point1" },
    { Icon: Cpu, k: "about.point2" },
    { Icon: Workflow, k: "about.point3" },
    { Icon: Lightbulb, k: "about.point4" },
  ];
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow={t("about.eyebrow")} title={t("about.title")} subtitle={t("about.body")} center={false} />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {points.map(({ Icon, k }) => (
              <div key={k} className="glass rounded-2xl p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient shadow-glow">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold">{t(`${k}.title`)}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{t(`${k}.desc`)}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat value={24} suffix="+" labelKey="stats.apps" />
          <Stat value={60} suffix="+" labelKey="stats.products" />
          <Stat value={120} suffix="+" labelKey="stats.clients" />
          <Stat value={8} suffix="+" labelKey="stats.years" />
        </div>
      </div>
    </section>
  );
}
