import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  fullWidth?: boolean;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select: React.FC<SelectProps> = ({ fullWidth, options, placeholder, className = '', ...props }) => {
  return (
    <div className={`relative ${fullWidth ? 'w-full' : ''}`}>
        <select
          className={`appearance-none border border-gray-300 bg-white rounded-full px-4 py-2.5 pr-8 text-sm md:text-base focus:outline-none focus:border-ais-primary focus:ring-1 focus:ring-ais-primary transition-colors w-full cursor-pointer text-ais-text ${className}`}
          {...props}
          defaultValue=""
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
    </div>
  );
};