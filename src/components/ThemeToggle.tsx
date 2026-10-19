import React from 'react';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to warm light mode (Toodles)' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className={`group relative inline-flex items-center justify-between w-[64px] h-[34px] p-1 rounded-full cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BFCC] dark:focus-visible:ring-white active:scale-95 ${
        isDark
          ? 'bg-[#181818] border border-[#2E2E2E] hover:border-neutral-500 shadow-inner'
          : 'bg-[#EFE5EC] border border-[#E4D0D9] hover:border-[#D9BFCC] shadow-inner'
      } ${className}`}
    >
      {/* Background ambient icons */}
      <span
        aria-hidden="true"
        className={`absolute left-2 flex items-center justify-center transition-opacity duration-300 ${
          isDark ? 'opacity-40 text-neutral-500' : 'opacity-0'
        }`}
      >
        <Moon className="w-3.5 h-3.5" />
      </span>

      <span
        aria-hidden="true"
        className={`absolute right-2 flex items-center justify-center transition-opacity duration-300 ${
          isDark ? 'opacity-0' : 'opacity-40 text-[#85697A]'
        }`}
      >
        <Sun className="w-3.5 h-3.5" />
      </span>

      {/* Animated Sliding Pill Thumb */}
      <span
        className={`relative z-10 flex items-center justify-center w-[26px] h-[26px] rounded-full transition-all duration-300 ease-out shadow-sm ${
          isDark
            ? 'translate-x-[30px] bg-[#2A2A2A] text-amber-300 border border-[#3E3E3E] group-hover:scale-105'
            : 'translate-x-0 bg-[#FFFCFA] text-[#6B4B5C] border border-[#E4D0D9] group-hover:scale-105'
        }`}
      >
        {isDark ? (
          <Sun className="w-3.5 h-3.5 transition-transform duration-300 rotate-0 group-hover:rotate-45" />
        ) : (
          <Moon className="w-3.5 h-3.5 transition-transform duration-300 -rotate-12 group-hover:rotate-0 text-[#6B4B5C]" />
        )}
      </span>

      {/* Tiny decorative indicator */}
      <span className="sr-only">
        {isDark ? 'Current theme: Dark. Click to switch to Light.' : 'Current theme: Light. Click to switch to Dark.'}
      </span>
    </button>
  );
};
