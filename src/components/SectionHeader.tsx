interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  action?: React.ReactNode;
}

export function SectionHeader({ eyebrow, title, description, dark, action }: Props) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <div className={`font-mono text-xs font-semibold ${dark ? 'text-[#E5A9B1]' : 'text-[#7B1626]'}`}>{eyebrow}</div>
        <h2 className={`mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl [text-wrap:balance] ${dark ? 'text-white' : 'text-[#111827]'}`}>
          {title}
        </h2>
        {description && (
          <p className={`mt-3 text-base leading-relaxed ${dark ? 'text-[#D1D5DB]' : 'text-[#4B5563]'}`}>{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
