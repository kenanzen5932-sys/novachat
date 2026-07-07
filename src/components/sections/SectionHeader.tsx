export function SectionHeader({
  eyebrow,
  title,
  titleLine2,
  subtitle,
  center = true,
}: {
  eyebrow: string;
  title: string;
  titleLine2?: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-4xl px-1 text-center sm:px-0" : "max-w-4xl"}>
      <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--nova-cyan)]">
        {eyebrow}
      </div>
      <h2
        className={`mt-3 font-display text-3xl font-black tracking-tight sm:text-5xl ${
          titleLine2
            ? "flex flex-row flex-wrap items-baseline justify-center gap-x-3 gap-y-1 sm:gap-x-4"
            : ""
        } ${center ? "" : "justify-start"}`}
      >
        <span className="text-gradient">{title}</span>
        {titleLine2 && <span className="text-gradient">{titleLine2}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
