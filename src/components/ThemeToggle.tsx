import React from 'react';
import { Sun, Moon } from 'lucide-react';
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
      title={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-heading dark:font-mono font-medium rounded-md cursor-pointer transition-all border select-none ${
        isDark
          ? 'bg-[#181818] border-[#2E2E2E] text-neutral-200 hover:text-white hover:bg-[#222222] hover:border-neutral-500'
          : 'bg-[#FFFCFA] border-[#E4D0D9] text-[#4A3540] hover:bg-[#F5ECE9] hover:border-[#D9BFCC] shadow-xs'
      } ${className}`}
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Light</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-[#6B5261] shrink-0" />
          <span>Dark</span>
        </>
      )}
    </button>
  );
};
