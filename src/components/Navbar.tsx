import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { scrollToTop } from './SmoothScroll';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Order: About should be before projects, skills and the rest!
  const navLinks = [
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Skills & Tools', path: '/skills-tools' },
    { label: 'Education & Recognition', path: '/education-recognition' },
    { label: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => {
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
    // If not on '/', Link navigates back to '/' naturally and resets scroll to top
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-md transition-colors duration-200 ${
        scrolled
          ? 'bg-black/95 border-b border-[#222222] shadow-sm shadow-black/80'
          : 'bg-black/85 border-b border-[#141414]'
      }`}
    >
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Brand / Name Logo - If on landing page, smoothly scroll to top; otherwise navigate to landing page */}
        <Link
          to="/"
          onClick={handleLogoClick}
          aria-label={
            location.pathname === '/'
              ? 'Scroll to top of homepage'
              : 'Return to homepage'
          }
          className="text-sm sm:text-base font-semibold tracking-tight text-white hover:text-neutral-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded px-1 -ml-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Kosi Amamchukwu</span>
        </Link>

        {/* Primary Nav Links (About first, no Home link, no download resume button) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm text-neutral-400"
        >
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded ${
                  active
                    ? 'text-white font-medium'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-white rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle - Touch friendly */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-neutral-400 hover:text-white hover:bg-[#141414] rounded transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-b border-[#1A1A1A] bg-[#0A0A0A] px-4 pt-3 pb-6 animate-in slide-in-from-top-1 duration-150"
          role="dialog"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-3 text-sm sm:text-base min-h-[44px] rounded transition-colors flex items-center justify-between ${
                    active
                      ? 'bg-[#141414] text-white font-medium'
                      : 'text-neutral-400 hover:bg-[#141414] hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
