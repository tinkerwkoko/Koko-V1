import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, FileText, ArrowUpRight } from 'lucide-react';
import { scrollToTop } from './SmoothScroll';
import { ThemeToggle } from './ThemeToggle';
import { RESUME_URL } from '../data/links';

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

  // Navigation links
  const navLinks = [
    { label: 'About', path: '/#about' },
    { label: 'Experience', path: '/experience' },
    { label: 'Projects', path: '/projects' },
    { label: 'Skills & Tools', path: '/skills-tools' },
    { label: 'Education & Recognition', path: '/education-recognition' },
    { label: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => {
    if (path === '/projects') {
      return location.pathname === '/projects' || location.pathname.startsWith('/projects/');
    }
    if (path === '/#about') {
      return location.pathname === '/' && location.hash === '#about';
    }
    return location.pathname === path;
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      e.preventDefault();
      scrollToTop(true);
    }
  };

  const handleNavClick = (path: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (path === '/#about') {
      if (location.pathname === '/') {
        e.preventDefault();
        const el = document.getElementById('about');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-md transition-all duration-200 ${
        scrolled
          ? 'bg-[#F8F2EF]/95 dark:bg-[#0C0C0C]/95 border-b border-[#E4D0D9] dark:border-[#222222] shadow-sm shadow-[#4A3540]/5'
          : 'bg-[#F8F2EF]/85 dark:bg-[#0C0C0C]/85 border-b border-[#EBDCE3] dark:border-[#1F1F1F]'
      }`}
    >
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3 sm:gap-6">
        {/* Brand / Name Logo */}
        <Link
          to="/"
          onClick={handleLogoClick}
          aria-label={
            location.pathname === '/'
              ? 'Scroll to top of homepage'
              : 'Return to homepage'
          }
          className="group flex items-center gap-1.5 font-heading dark:font-sans text-base sm:text-lg font-semibold tracking-tight text-[#4A3540] dark:text-white hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BFCC] dark:focus-visible:ring-white rounded-lg px-1.5 py-1 -ml-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Kosi Amamchukwu</span>
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[#D9BFCC] dark:bg-neutral-500 transition-transform group-hover:scale-125"
          />
        </Link>

        {/* Desktop Primary Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-heading dark:font-sans"
        >
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={(e) => handleNavClick(link.path, e)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BFCC] dark:focus-visible:ring-white rounded-md px-1.5 ${
                  active
                    ? 'text-[#4A3540] dark:text-white font-semibold'
                    : 'text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white font-medium'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1.5 right-1.5 h-[2.5px] bg-[#D9BFCC] dark:bg-white rounded-full transition-all"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right side: CV Link, Theme Toggle and Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold text-neutral-900 dark:text-white bg-white dark:bg-[#18181A] hover:bg-neutral-100 dark:hover:bg-[#222226] border border-[#E5E0DB] dark:border-[#2C2C30] rounded-lg transition-all shadow-xs"
            title="View / Download official CV on Google Drive"
          >
            <FileText className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400" />
            <span>CV</span>
            <ArrowUpRight className="w-3 h-3 text-neutral-400" />
          </a>

          {/* Animated Theme Toggle */}
          <ThemeToggle />

          {/* Mobile Menu Toggle - Touch friendly */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden min-w-[42px] min-h-[42px] flex items-center justify-center p-2 text-[#6B5261] dark:text-neutral-300 hover:text-[#4A3540] dark:hover:text-white bg-[#F1E7E6] dark:bg-[#141414] border border-[#E4D0D9] dark:border-[#242424] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BFCC] dark:focus-visible:ring-white cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-b border-[#E4D0D9] dark:border-[#222222] bg-[#FFFCFA] dark:bg-[#121212] px-4 pt-3 pb-6 animate-in slide-in-from-top-1 duration-150 shadow-lg shadow-[#4A3540]/5"
          role="dialog"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col space-y-1 font-heading dark:font-sans">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => {
                    handleNavClick(link.path, e);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-4 py-3 text-sm sm:text-base min-h-[44px] rounded-md transition-colors flex items-center justify-between ${
                    active
                      ? 'bg-[#F1E7E6] dark:bg-[#1C1C1C] text-[#4A3540] dark:text-white font-semibold border border-[#E4D0D9] dark:border-transparent'
                      : 'text-[#85697A] dark:text-neutral-400 hover:bg-[#F8F2EF] dark:hover:bg-[#1C1C1C] hover:text-[#4A3540] dark:hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="w-2 h-2 rounded-full bg-[#D9BFCC] dark:bg-white" />
                  )}
                </Link>
              );
            })}

            {/* Mobile CV Link */}
            <div className="pt-2">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-3 text-sm rounded-md font-semibold text-neutral-900 dark:text-white bg-[#F1E7E6] dark:bg-[#1C1C1C] border border-[#E4D0D9] dark:border-transparent flex items-center justify-between transition-colors"
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                  <span>Curriculum Vitae (PDF)</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
