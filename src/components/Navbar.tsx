import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { scrollToTop, scrollToElement } from './SmoothScroll';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/#about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'Approach & Skills', path: '/approach-skills' },
  { label: 'Correspondence', path: '/contact' }
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/' && location.hash !== '#about';
    }
    if (path === '/#about') {
      return location.pathname === '/' && location.hash === '#about';
    }
    if (path === '/projects') {
      return location.pathname === '/projects' || location.pathname.startsWith('/projects/');
    }
    return location.pathname === path;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    if (path === '/') {
      setMobileMenuOpen(false);
      if (location.pathname === '/') {
        e.preventDefault();
        if (location.hash) {
          navigate('/', { replace: true });
        }
        scrollToTop(true);
      }
      return;
    }

    if (path === '/#about') {
      setMobileMenuOpen(false);
      if (location.pathname === '/') {
        e.preventDefault();
        if (location.hash !== '#about') {
          navigate('/#about', { replace: true });
        }
        scrollToElement('about', -84);
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      e.preventDefault();
      if (location.hash) {
        navigate('/', { replace: true });
      }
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
            className="inline-flex items-center gap-2 font-display text-lg sm:text-[21px] text-[#362015] hover:text-[#762F32] transition-colors whitespace-nowrap shrink-0 rounded-xs focus-visible:outline-2 focus-visible:outline-[#762F32] focus-visible:outline-offset-4"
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

          {/* Zone 2: Six-Item Primary Editorial Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13.5px] xl:text-[14.5px] font-editorial"
          >
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors rounded-xs focus-visible:outline-2 focus-visible:outline-[#762F32] focus-visible:outline-offset-4 ${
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
              className="lg:hidden min-w-[42px] min-h-[42px] rounded-full flex items-center justify-center bg-[#F6ECD8]/75 border border-[#4B3021]/35 text-[#4B3021] hover:border-[#762F32] hover:text-[#762F32] shadow-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#762F32] focus-visible:outline-offset-2"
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
          className="lg:hidden paper-catalogue rounded-none border-x-0 border-t-0 px-5 pt-3 pb-6 shadow-md"
          role="dialog"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col divide-y divide-[#4B3021]/15">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => {
                    handleNavClick(e, link.path);
                    setMobileMenuOpen(false);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`py-3 min-h-[44px] flex items-center justify-between font-editorial text-base transition-colors rounded-xs focus-visible:outline-2 focus-visible:outline-[#762F32] focus-visible:outline-offset-2 ${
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
