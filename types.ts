import React from 'react';

export interface Product {
  id: string;
  name: string;
  variant: string;
  price: number;
  imageUrl: string;
  originalPrice?: number;
}

export interface PriceItem {
  label: string;
  subLabel?: string;
  value: number;
  isDiscount?: boolean;
  type?: 'standard' | 'highlight' | 'header';
}

export interface OrderSummary {
  refId: string;
  product: Product;
  priceBreakdown: {
    devicePrice: number;
    discounts: PriceItem[];
    addons: PriceItem[];
    serviceFee: number; // Advance payment
  };
  totalDue: number;
  vatIncluded: boolean;
  totalSaved: number;
  tradeInOffer?: {
    maxVal: number;
    title: string;
    description: string;
  };
}

// For UI Components
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}