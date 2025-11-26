import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
}

export const Select: React.FC<SelectProps> = ({ label, options, error, className = '', ...props }) => {
  return (
    <div className={`flex flex-col ${className}`}>
      <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5 ml-1">
        {label}
      </label>
      <div className="relative">
        <select
          className={`
            w-full px-4 py-3 rounded-md border text-gray-900 appearance-none
            focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow
            ${error ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-white'}
          `}
          {...props}
        >
          <option value="" disabled>Select {label}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
          <ChevronDown size={16} />
        </div>
      </div>
      {error && <span className="text-xs text-red-500 mt-1 ml-1">{error}</span>}
    </div>
  );
};