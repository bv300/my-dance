import React from 'react';

interface DecorativeBorderProps {
  className?: string;
}

export default function DecorativeBorder({ className = '' }: DecorativeBorderProps) {
  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <svg width="100%" height="40" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="circlePattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="0" cy="20" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="20" cy="20" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="40" cy="20" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="40" fill="url(#circlePattern)" />
      </svg>
    </div>
  );
}
