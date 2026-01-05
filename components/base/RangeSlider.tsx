import React from 'react';

interface RangeSliderProps {
  min: number;
  max: number;
  className?: string;
}

export const RangeSlider: React.FC<RangeSliderProps> = ({ min, max, className = '' }) => {
  return (
    <div className={`pt-2 pb-6 ${className}`}>
      <div className="relative h-1.5 bg-gray-200 rounded-full w-full">
        {/* Active Track */}
        <div className="absolute left-0 right-0 top-0 bottom-0 bg-ais-primary rounded-full"></div>
        
        {/* Left Thumb */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-5 h-5 bg-white border-2 border-ais-primary rounded-full shadow-md cursor-pointer hover:scale-110 transition-transform"></div>
        
        {/* Right Thumb */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-5 h-5 bg-white border-2 border-ais-primary rounded-full shadow-md cursor-pointer hover:scale-110 transition-transform"></div>
      </div>
      
      <div className="flex justify-between mt-3">
         <span className="text-xs text-gray-500 font-light">{min.toLocaleString()}</span>
         <span className="text-xs text-gray-500 font-light">{max.toLocaleString()}</span>
      </div>
    </div>
  );
};