export default function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = 'left',
  light = false,
}) {
  const centered = align === 'center';

  return (
    <div className={centered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-3 ${
            light
              ? 'bg-white/10 text-teal-300 border border-white/15'
              : 'bg-[#F0FDFA] text-[#0F766E] border border-teal-200/80'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight ${
          light ? 'text-white' : 'text-[#0B3B66]'
        }`}
      >
        {title}{' '}
        {accent && (
          <span
            className={`font-serif italic font-semibold ${
              light ? 'text-teal-300' : 'text-[#0D9488]'
            }`}
          >
            {accent}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base sm:text-lg leading-relaxed ${
            light ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

