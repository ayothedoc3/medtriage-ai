
import React from 'react';

export const BloodPressureIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75C12 5.231 10.769 4 9.25 4S6.5 5.231 6.5 6.75v10.5C6.5 18.769 7.731 20 9.25 20s2.75-1.231 2.75-2.75M12 6.75h1.5C14.769 6.75 16 8.019 16 9.5v5c0 1.481-1.231 2.75-2.75 2.75H12" />
  </svg>
);
