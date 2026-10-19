import React, { useState, useEffect } from 'react';

const roles = [
  'Technical Product Management',
  'Product Analyst',
  'Business Analyst',
  'AI & Data',
  'Systems Thinker',
  'Software Engineer',
  'Project Manager'
];

export const RoleRotator: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(110);

  useEffect(() => {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setText(roles[roleIndex]);
      return;
    }

    const currentFullText = roles[roleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        setText(currentFullText.substring(0, text.length + 1));
        setSpeed(85 + Math.random() * 40); // Natural typewriter cadence

        if (text.length + 1 === currentFullText.length) {
          // Pause when full word is completed
          setSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        // Deleting backward
        setText(currentFullText.substring(0, text.length - 1));
        setSpeed(45);

        if (text.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setSpeed(400); // Brief pause before starting next word
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, speed]);

  return (
    <div
      className="inline-flex items-center justify-center min-h-[2rem] sm:min-h-[2.5rem] font-heading dark:font-mono text-sm sm:text-lg md:text-xl text-[#4A3540] dark:text-neutral-200 font-medium tracking-tight text-center max-w-full"
      aria-label={`Role: ${roles[roleIndex]}`}
      aria-live="polite"
    >
      <span className="truncate max-w-[280px] sm:max-w-none">{text}</span>
      <span
        className="inline-block w-[2px] h-4 sm:h-5 bg-[#D9BFCC] dark:bg-white ml-1 animate-pulse shrink-0"
        aria-hidden="true"
      />
    </div>
  );
};
