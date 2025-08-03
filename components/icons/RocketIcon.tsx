
import React from 'react';

const RocketIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <path d="M4.5 16.5c-1.5 1.5-3 1.5-4.5 0" />
    <path d="M13 19c0 1.5-1.5 3-3 3s-3-1.5-3-3v-3" />
    <path d="m14 13-5 5" />
    <path d="M10 11H7" />
    <path d="m20.5 4.5-9 9" />
    <path d="M11 5.5V2l2 2 4 4 2 2v-4.5" />
    <path d="m4.5 12.5-3-3" />
    <path d="M19 10.5c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5.7-1.5 1.5-1.5 1.5.7 1.5 1.5Z" />
  </svg>
);

export default RocketIcon;
