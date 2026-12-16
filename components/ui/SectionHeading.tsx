
interface SectionHeadingProps {
  label: string;
  title: string;
  description: string;
}

export function SectionHeading({
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <p className="section-label">{label}</p>

      <h2 className="section-title">{title}</h2>

      <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 md:text-base">
        {description}
      </p>
    </div>
  );
}
