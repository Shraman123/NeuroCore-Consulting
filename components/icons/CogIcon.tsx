
import React from 'react';

const CogIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" />
    <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
    <path d="M12 2v2" />
    <path d="M12 22v-2" />
    <path d="m17 7 1.65 1.65" />
    <path d="m5.35 15.35 1.65 1.65" />
    <path d="M22 12h-2" />
    <path d="M4 12H2" />
    <path d="m17 17-1.65-1.65" />
    <path d="m6.35 6.35-1.65-1.65" />
  </svg>
);

export default CogIcon;
