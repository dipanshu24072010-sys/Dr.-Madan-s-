import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_DETAILS } from '../data/clinicData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Doctor', href: '#doctor' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Feedback', href: '#feedback' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[99] focus:bg-white focus:text-[#0b2545] focus:px-3 focus:py-2 focus:rounded-md focus:shadow-md focus:font-semibold"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 bg-white/96 backdrop-blur-md border-b border-[#d6e3ec]">
        <div className="max-w-[1140px] mx-auto px-5 min-h-[68px] flex items-center justify-between gap-6">
          <a
            href="#home"
            aria-label="Dr. Madan’s Dental Clinic, home"
            className="flex items-center gap-2.5 text-[#0b2545] font-serif-clinic font-bold text-[17px] leading-tight whitespace-nowrap shrink-0"
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 64 64"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="64" height="64" rx="16" fill="#0b2545" />
              <path
                d="M32 14c-6-4-16-1-16 9 0 6 3 8 4 15 1 6 3 11 6 11s3-8 6-8 3 8 6 8 5-5 6-11c1-7 4-9 4-15 0-10-10-13-16-9z"
                fill="#2dd4bf"
              />
            </svg>
            <span>{CLINIC_DETAILS.name}</span>
          </a>

          <nav
            id="links"
            aria-label="Main"
            className="hidden lg:flex items-center gap-5"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[15px] font-medium text-[#1c2b3a] hover:text-[#0e8f8e] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#book"
              className="hidden lg:inline-flex items-center justify-center bg-[#0e8f8e] hover:bg-[#0b2545] text-white font-semibold text-[15px] px-5 py-2.5 rounded-full transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(11,37,69,0.15)] whitespace-nowrap shrink-0"
            >
              Book Enquiry
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-links"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0b2545] hover:bg-[#e8f5fa] transition-colors"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-links"
            aria-label="Mobile navigation"
            className="lg:hidden absolute left-0 right-0 top-[68px] bg-white border-b border-[#d6e3ec] px-5 py-4 flex flex-col gap-3 shadow-lg"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-[16px] font-medium text-[#1c2b3a] hover:text-[#0e8f8e] py-1.5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setMenuOpen(false)}
              className="mt-1 text-center bg-[#0e8f8e] hover:bg-[#0b2545] text-white font-semibold text-[16px] px-5 py-3 rounded-full transition-colors"
            >
              Book Enquiry
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
