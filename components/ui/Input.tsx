import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, icon, className = '', ...props }) => {
  return (
    <div className={`flex flex-col ${className}`}>
      <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5 ml-1">
        {label}
      </label>
      <div className="relative">
        <input
          className={`
            w-full px-4 py-3 rounded-md border text-gray-900 placeholder-gray-400
            focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow
            ${error ? 'border-red-500 bg-red-50' : 'border-gray-300 bg-white'}
            ${icon ? 'pl-10' : ''}
            disabled:bg-gray-100 disabled:text-gray-500
          `}
          {...props}
        />
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            {icon}
          </div>
        )}
      </div>
      {error && <span className="text-xs text-red-500 mt-1 ml-1">{error}</span>}
    </div>
  );
};