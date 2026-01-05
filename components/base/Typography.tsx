import React from 'react';

interface TypographyProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body1' | 'body2' | 'caption' | 'label';
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'white' | 'dark';
  weight?: 'normal' | 'medium' | 'bold';
  className?: string;
  children: React.ReactNode;
  align?: 'left' | 'center' | 'right';
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body1',
  color = 'dark',
  weight,
  className = '',
  align = 'left',
  children
}) => {
  const baseStyle = `transition-colors duration-200 text-${align}`;

  // Map variants to Tailwind classes
  const variantStyles = {
    h1: 'text-2xl md:text-3xl',
    h2: 'text-xl md:text-2xl',
    h3: 'text-lg md:text-xl',
    body1: 'text-base',
    body2: 'text-sm',
    caption: 'text-xs',
    label: 'text-[10px] uppercase tracking-wider',
  };

  // Map colors
  const colorStyles = {
    primary: 'text-ais-primary',
    secondary: 'text-gray-500',
    success: 'text-green-600',
    danger: 'text-ais-red',
    white: 'text-white',
    dark: 'text-ais-text',
  };

  // Map weights
  const weightStyles = {
    normal: 'font-normal',
    medium: 'font-medium',
    bold: 'font-bold',
  };

  // Defaults based on variant if weight not specified
  const defaultWeight = {
    h1: 'font-bold',
    h2: 'font-bold',
    h3: 'font-semibold',
    body1: 'font-normal',
    body2: 'font-normal',
    caption: 'font-normal',
    label: 'font-bold',
  };

  const appliedWeight = weight ? weightStyles[weight] : weightStyles[defaultWeight[variant] as keyof typeof weightStyles];

  return (
    <div className={`${baseStyle} ${variantStyles[variant]} ${colorStyles[color]} ${appliedWeight} ${className}`}>
      {children}
    </div>
  );
};