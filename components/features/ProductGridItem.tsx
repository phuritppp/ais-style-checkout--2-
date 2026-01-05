import React from 'react';
import { Card } from '../base/Card';
import { Typography } from '../base/Typography';

interface ProductGridItemProps {
  imageUrl: string;
  name: string;
  price: number;
  originalPrice?: number;
  startPriceLabel?: string;
}

export const ProductGridItem: React.FC<ProductGridItemProps> = ({ imageUrl, name, price, originalPrice, startPriceLabel }) => {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow cursor-pointer bg-white group" padding="sm" border radius="xl">
      <div className="relative pt-[100%] mb-3 bg-white overflow-hidden rounded-lg">
          <img 
            src={imageUrl} 
            alt={name} 
            className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300" 
          />
      </div>
      <div className="flex-1 flex flex-col px-2 pb-2">
          <Typography variant="body2" weight="bold" className="mb-2 text-ais-dark line-clamp-2 min-h-[40px] text-sm md:text-base">
            {name}
          </Typography>
          <div className="mt-auto">
             <Typography variant="caption" className="text-gray-400 font-light text-[10px] md:text-xs">
               {startPriceLabel || 'ราคาเริ่มต้น'}
             </Typography>
             <Typography variant="body1" weight="bold" className="text-ais-text text-base md:text-lg">
               {price.toLocaleString()} บาท
             </Typography>
             {originalPrice && (
                 <Typography variant="caption" className="text-gray-400 line-through text-xs">
                    {originalPrice.toLocaleString()} บาท
                 </Typography>
             )}
          </div>
      </div>
    </Card>
  );
};