import { Link } from 'react-router-dom';

const MARQUEE_ITEMS = [
  'Admissions Open for 2026–27 — B.Sc. Nursing, GNM & Paramedical Diplomas',
  'Siddhartha Paramedical Colleges & Vennela School of Nursing — Nalgonda, Telangana',
  '100% Clinical Hospital Rotations & Hands-on Simulation Labs',
  'Admissions Helpline: +91 93464 10606 (Mon–Sat, 8:30 AM – 6:00 PM)',
];

export default function AdmissionsMarquee() {
  return (
    <div className="bg-[#8A0C00] text-white border-b border-white/15 overflow-hidden">
      <div className="max-w-full flex items-center">
        {/* Fixed Left Pill Badge */}
        <Link
          to="/admissions"
          className="shrink-0 z-10 bg-[#087E10] hover:bg-[#06630C] px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span>Admissions Open</span>
        </Link>

        {/* Smooth Scrolling Marquee Track */}
        <div className="flex-1 overflow-hidden py-2">
          <div className="animate-marquee items-center gap-10 whitespace-nowrap text-xs sm:text-sm font-medium">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
              <Link
                key={`${idx}-${text.slice(0, 12)}`}
                to="/admissions"
                className="inline-flex items-center gap-3 text-white/95 hover:text-[#EEC643] transition-colors"
              >
                <span>{text}</span>
                <span className="text-white/40 pl-4">&bull;</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
