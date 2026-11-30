export default function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className = "",
}) {
  return (
    <section className={`border-b border-line bg-sand/50 ${className}`}>
      <div className="container-page pb-16 pt-14 sm:pb-20 sm:pt-20">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-4 max-w-3xl text-balance text-[2.6rem] leading-[1.02] sm:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-forest/60">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
