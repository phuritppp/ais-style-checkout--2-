import React from 'react';
import { Typography } from './Typography';

interface InfoRowProps {
  label: string;
  subLabel?: string;
  value: React.ReactNode;
  isHighlight?: boolean;
  bold?: boolean;
  className?: string;
}

export const InfoRow: React.FC<InfoRowProps> = ({ 
  label, 
  subLabel, 
  value, 
  isHighlight = false, 
  bold = false, 
  className = '' 
}) => {
  return (
    <div className={`flex justify-between items-start py-2 ${className}`}>
      <div className="flex flex-col pr-4">
        <Typography 
          variant="body1" 
          weight={bold ? 'bold' : 'normal'} 
          className={isHighlight ? 'text-ais-text' : 'text-ais-text'}
        >
          {label}
        </Typography>
        {subLabel && (
          <Typography variant="caption" className="text-gray-400 mt-0.5 font-light">
            {subLabel}
          </Typography>
        )}
      </div>
      <div className="whitespace-nowrap">
        {typeof value === 'string' || typeof value === 'number' ? (
           <Typography 
             variant="body1" 
             weight={bold ? 'bold' : 'normal'}
             className={isHighlight ? 'text-ais-text' : 'text-ais-text'}
           >
             {value}
           </Typography>
        ) : (
          value
        )}
      </div>
    </div>
  );
};