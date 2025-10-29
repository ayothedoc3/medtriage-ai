
import React from 'react';

export const OxygenIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <text x="5" y="19" fontFamily="sans-serif" fontSize="14" fontWeight="bold" fill="currentColor">O₂</text>
  </svg>
);
