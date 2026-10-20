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
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 border select-none ${
        isDark
          ? 'bg-[#181818] border-[#2E2E2E] hover:bg-[#242424] hover:border-neutral-500'
          : 'bg-[#FFFCFA] border-[#E4D0D9] hover:bg-[#F5ECE9] hover:border-[#D9BFCC] shadow-xs'
      } ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-white shrink-0 transition-transform duration-200 hover:rotate-45" />
      ) : (
        <Moon className="w-4 h-4 text-[#4A3540] shrink-0 transition-transform duration-200 -rotate-12 hover:rotate-0" />
      )}
    </button>
  );
};
