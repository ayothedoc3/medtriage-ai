
import React from 'react';

export const ThermometerIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 13.5l3 3m0 0l3-3m-3 3v-6m-1.5-3.375A3.75 3.75 0 1112 3.75a3.75 3.75 0 01-1.5 2.875M9 13.5v3.375A3.75 3.75 0 0012 20.25a3.75 3.75 0 003-3.375V13.5" />
  </svg>
);
