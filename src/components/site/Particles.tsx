import { useMemo } from "react";

// Lightweight deterministic-ish particle field for hero backgrounds.
export function Particles({ count = 36 }: { count?: number }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (n: number) => ((Math.sin((i + 1) * n) + 1) / 2);
        return {
          left: `${r(12.9898) * 100}%`,
          top: `${r(78.233) * 100}%`,
          size: 1 + r(43.123) * 2.5,
          delay: r(91.345) * 8,
          duration: 6 + r(23.45) * 8,
          hue: ["#0066FF", "#7C3AED", "#06B6D4", "#ffffff"][i % 4],
          opacity: 0.25 + r(7.13) * 0.6,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full blur-[0.5px]"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            background: d.hue,
            opacity: d.opacity,
            boxShadow: `0 0 ${d.size * 6}px ${d.hue}`,
            animation: `float-slow ${d.duration}s ease-in-out ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
