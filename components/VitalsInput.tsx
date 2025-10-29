import React from 'react';

interface VitalsInputProps {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon: React.ReactNode;
  placeholder?: string;
  type?: string;
}

export const VitalsInput: React.FC<VitalsInputProps> = ({ id, label, unit, value, onChange, icon, placeholder, type = 'number' }) => {
  return (
    <div className="relative">
      <label htmlFor={id} className="block text-sm font-medium text-slate-400 mb-2">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cyan-400">{icon}</span>
        <input
          type={type}
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="pl-11 pr-16 block w-full bg-slate-800 border-slate-700 rounded-lg shadow-sm focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm text-slate-100 placeholder-slate-500"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm">{unit}</span>
      </div>
    </div>
  );
};