import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'contained' | 'outlined' | 'ghost' | 'pill';
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'contained',
  fullWidth = false,
  className = '',
  children,
  startIcon,
  endIcon,
  ...props
}) => {
  const base = "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-medium transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100";
  
  const variants = {
    contained: "bg-ais-primary text-white hover:bg-[#76a835] shadow-sm",
    outlined: "border border-ais-primary text-ais-primary hover:bg-ais-light",
    ghost: "bg-transparent text-ais-primary hover:bg-gray-50",
    pill: "bg-ais-primary text-white text-xs py-1 px-3"
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button 
      className={`${base} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {startIcon && <span>{startIcon}</span>}
      {children}
      {endIcon && <span>{endIcon}</span>}
    </button>
  );
};