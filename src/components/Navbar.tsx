import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { scrollToTop } from './SmoothScroll';

const primaryNavLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'Correspondence', path: '/contact' }
];

const mobileExtraLinks = [
  { label: 'Skills & Instruments', path: '/skills-tools' },
  { label: 'Scholastic Record', path: '/education-recognition' }
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/projects') {
      return location.pathname === '/projects' || location.pathname.startsWith('/projects/');
    }
    return location.pathname === path;
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      e.preventDefault();
      scrollToTop(true);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#EFE1C6]/94 backdrop-blur-xs shadow-[0_2px_14px_rgba(54,32,21,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="h-[68px] flex items-center justify-between gap-6">
          {/* Zone 1: Editorial Masthead Wordmark */}
          <Link
            to="/"
            onClick={handleLogoClick}
            className="inline-flex items-center gap-2 font-display text-lg sm:text-[21px] text-[#362015] hover:text-[#762F32] transition-colors whitespace-nowrap shrink-0"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 18 18"
              className="w-4 h-4 text-[#762F32]/80 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M9 2C7.4 5 5.2 7 2 9c3.2 2 5.4 4 7 7 1.6-3 3.8-5 7-7-3.2-2-5.4-4-7-7Z" />
              <circle cx="9" cy="9" r="1.5" fill="currentColor" stroke="none" />
            </svg>
            <span>Kosiso’s Archive</span>
          </Link>

          {/* Zone 2: Editorial Navigation (About before Projects) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[15px] font-editorial"
          >
            {primaryNavLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#762F32] font-semibold'
                      : 'text-[#553827] hover:text-[#362015]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 -translate-x-1/2 -bottom-1.5 flex items-center gap-1"
                    >
                      <span className="w-3 h-px bg-[#762F32]/75" />
                      <span className="w-1 h-1 rotate-45 bg-[#762F32]" />
                      <span className="w-3 h-px bg-[#762F32]/75" />
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Archive Edition Notation + Soft Oval Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 font-archive text-[11px] tracking-[0.12em] text-[#6C4D35] select-none whitespace-nowrap">
              <span className="text-[#762F32]/70" aria-hidden="true">❧</span>
              <span>Vol. 01</span>
            </span>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-w-[42px] min-h-[42px] rounded-full flex items-center justify-center bg-[#F6ECD8]/75 border border-[#4B3021]/35 text-[#4B3021] hover:border-[#762F32] hover:text-[#762F32] shadow-xs transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Subtle printed double-hairline masthead rule */}
        <div
          aria-hidden="true"
          className={`h-[3px] border-t border-b transition-opacity duration-200 ${
            scrolled
              ? 'border-[#4B3021]/22 opacity-100'
              : 'border-[#4B3021]/18 opacity-85'
          }`}
        />
      </div>

      {/* Mobile Stationery Drawer */}
      {mobileMenuOpen && (
        <div
          className="md:hidden paper-catalogue rounded-none border-x-0 border-t-0 px-5 pt-3 pb-6 shadow-md"
          role="dialog"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col divide-y divide-[#4B3021]/15">
            {[...primaryNavLinks, ...mobileExtraLinks].map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3 min-h-[44px] flex items-center justify-between font-editorial text-base transition-colors ${
                    active ? 'text-[#762F32] font-semibold' : 'text-[#4B3021] hover:text-[#762F32]'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="archive-stamp text-[9px]">
                      Viewing
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
