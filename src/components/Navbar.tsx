import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { scrollToTop } from './SmoothScroll';

const primaryNavLinks = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' }
];

const mobileExtraLinks = [
  { label: 'Skills & Tools', path: '/skills-tools' },
  { label: 'Education & Recognition', path: '/education-recognition' }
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
          ? 'bg-[#EFE2C8]/96 backdrop-blur-xs shadow-[0_1px_0_rgba(75,48,33,0.22)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`h-16 flex items-center justify-between gap-6 transition-colors ${
            scrolled ? '' : 'border-b border-[#4B3021]/22'
          }`}
        >
          {/* Zone 1: Wordmark */}
          <Link
            to="/"
            onClick={handleLogoClick}
            className="font-display text-lg sm:text-xl text-[#3A2316] hover:text-[#762F32] transition-colors whitespace-nowrap shrink-0"
          >
            Kosiso’s Archive
          </Link>

          {/* Zone 2: Clean Editorial Nav Links */}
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
                      : 'text-[#5A3D2B] hover:text-[#3A2316]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#762F32]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Archive Volume Reference + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-block font-archive text-[11px] tracking-[0.14em] uppercase text-[#76573C] select-none whitespace-nowrap">
              Vol. 01
            </span>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-w-[42px] min-h-[42px] flex items-center justify-center border border-[#4B3021]/30 text-[#4B3021] hover:border-[#762F32] hover:text-[#762F32] transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="md:hidden bg-[#EFE2C8] border-b border-[#4B3021]/30 px-4 pt-3 pb-6 shadow-md"
          role="dialog"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col divide-y divide-[#4B3021]/14">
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
                    <span className="font-archive text-[10px] uppercase tracking-wider text-[#762F32]">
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
