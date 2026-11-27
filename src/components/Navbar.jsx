import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const HEADER_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Colleges', path: '/colleges' },
  { label: 'Courses', path: '/courses' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Contact', path: '/contact' },
];

function SocialIcons() {
  return (
    <>
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="w-9 h-9 rounded-full bg-[#C1C8D0]/45 text-[#087E10] hover:bg-[#087E10] hover:text-white flex items-center justify-center transition-colors"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13v-1.5c0-.28.22-.5.5-.5z" />
        </svg>
      </a>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="w-9 h-9 rounded-full bg-[#C1C8D0]/45 text-[#8A0C00] hover:bg-[#8A0C00] hover:text-white flex items-center justify-center transition-colors"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href="https://youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="w-9 h-9 rounded-full bg-[#C1C8D0]/45 text-[#8A0C00] hover:bg-[#8A0C00] hover:text-white flex items-center justify-center transition-colors"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94C22 15.1 22 12 22 12s0-3.1-.42-4.81zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
        </svg>
      </a>
    </>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-100">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
      >
        {/* Logo on the left */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <div className="w-11 h-11 rounded-full bg-[#087E10] flex items-center justify-center shadow-sm group-hover:bg-[#8A0C00] transition-colors">
            <svg
              viewBox="0 0 36 36"
              className="w-6 h-6 text-white"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 5L7 10v8c0 6.8 4.7 12.6 11 14.3 6.3-1.7 11-7.5 11-14.3v-8L18 5z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M18 12v10M13 17h10"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block font-bold text-base sm:text-lg tracking-tight text-slate-900">
              VENNELA
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#087E10]">
              School of Nursing
            </span>
          </div>
        </Link>

        {/* Navigation links in the center */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-6">
          {HEADER_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#087E10] font-semibold'
                    : 'text-slate-700 hover:text-[#8A0C00]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Social media icons on the right + Mobile menu button */}
        <div className="flex items-center gap-2.5">
          <div className="hidden lg:flex items-center gap-2">
            <SocialIcons />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#087E10]"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-1 shadow-lg">
          {HEADER_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#E6F2EC] text-[#0F7B49] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-slate-100 flex items-center gap-3 px-2">
            <SocialIcons />
          </div>
        </div>
      )}
    </header>
  );
}
