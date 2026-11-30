export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  tone = "dark",
  className = "",
}) {
  const light = tone === "light";

  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p className={`eyebrow ${light ? "text-gold" : ""}`}>{eyebrow}</p>
        )}
        <h2
          className={`mt-3 text-balance text-4xl leading-[1.05] sm:text-5xl ${
            light ? "text-cream" : "text-forest"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-5 max-w-xl text-base leading-relaxed ${
              light ? "text-cream/65" : "text-forest/60"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0 md:pb-1">{action}</div>}
    </div>
  );
}
