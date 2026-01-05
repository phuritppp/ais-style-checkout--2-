import React from 'react';
import { Card } from '../base/Card';
import { Typography } from '../base/Typography';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Card className="flex items-center gap-6 border border-gray-100 shadow-card bg-white rounded-xl h-full" padding="lg">
      <div className="w-24 h-32 flex-shrink-0 flex items-center justify-center">
        <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-auto h-full object-contain"
        />
      </div>
      <div className="flex-1 flex flex-col justify-center py-2">
        <Typography variant="body1" className="text-lg text-ais-text font-normal mb-1">{product.name}</Typography>
        <Typography variant="body2" className="text-ais-text mb-4 text-sm opacity-90">{product.variant}</Typography>
        <Typography variant="h2" weight="bold" className="text-ais-text text-2xl">
            {product.price.toLocaleString()} บาท
        </Typography>
      </div>
    </Card>
  );
};