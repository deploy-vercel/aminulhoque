export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-3xl sm:mb-12 ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`mb-2 text-sm font-semibold tracking-wide ${light ? "text-gold-300" : "text-gold-600"}`}>{eyebrow}</p>
      )}
      <h2 className={`text-2xl font-bold sm:text-3xl lg:text-4xl ${light ? "text-white" : "text-brand-900"}`}>{title}</h2>
      <div className={`mt-4 h-1 w-16 rounded-full bg-gold-500 ${align === "center" ? "mx-auto" : ""}`} aria-hidden />
      {description && <p className={`mt-4 text-lg ${light ? "text-brand-100" : "text-muted"}`}>{description}</p>}
    </div>
  );
}
