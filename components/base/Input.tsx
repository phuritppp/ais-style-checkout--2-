import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  fullWidth?: boolean;
}

export const Input: React.FC<InputProps> = ({ fullWidth, className = '', ...props }) => {
  return (
    <input
      className={`border border-gray-300 rounded-full px-4 py-2.5 text-base focus:outline-none focus:border-ais-primary focus:ring-1 focus:ring-ais-primary transition-colors placeholder:font-light placeholder:text-gray-400 ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    />
  );
};