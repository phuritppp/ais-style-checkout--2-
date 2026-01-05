import React from 'react';
import { Typography } from '../base/Typography';
import { InfoRow } from '../base/InfoRow';
import { PriceItem } from '../../types';

interface PriceSummaryProps {
  items: {
    devicePrice: number;
    discounts: PriceItem[];
    addons: PriceItem[];
    serviceFee: number;
  };
}

// Helper to format currency
const formatPrice = (val: number) => {
    if (val < 0) return `- ${Math.abs(val).toLocaleString()} บาท`;
    return `${val.toLocaleString()} บาท`;
};

export const PriceSummary: React.FC<PriceSummaryProps> = ({ items }) => {
  // Calculate total discounts for display logic
  const totalDiscounts = items.discounts.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="space-y-2">
      {/* Header with Edit Button */}
      <div className="flex justify-between items-center mb-6">
        <Typography variant="h2" weight="bold" className="text-ais-dark text-2xl">สรุปราคา</Typography>
        <button className="flex items-center gap-1 text-ais-primary text-sm font-medium hover:underline group font-sans">
            แก้ไขรายละเอียด
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
        </button>
      </div>

      <div className="space-y-1">
        <InfoRow 
            label="ราคาเครื่องเปล่า" 
            value={formatPrice(items.devicePrice)} 
            bold 
        />
        
        <div className="my-4 border-t border-dashed border-gray-300"></div>
        
        <Typography variant="body1" className="text-ais-greenText font-medium mb-1">ส่วนลดที่ได้รับ</Typography>
        {items.discounts.map((item, idx) => (
            <InfoRow 
                key={idx}
                label={item.label}
                subLabel={item.subLabel}
                value={formatPrice(item.value)}
                isHighlight={item.isDiscount}
            />
        ))}
        
        {/* Total Discounts Summary Row */}
        <div className="flex justify-between items-center mt-2 pt-2">
           <Typography variant="body1" weight="bold" className="text-ais-text text-lg">รวมส่วนลดที่ได้รับ</Typography>
           <Typography variant="body1" weight="bold" className="text-ais-text text-lg whitespace-nowrap">
             {formatPrice(totalDiscounts)}
           </Typography>
        </div>

        <div className="my-4 border-t border-dashed border-gray-300"></div>

        <Typography variant="body1" className="text-ais-greenText font-medium mb-1">สินค้าและบริการเพิ่มเติม</Typography>
        {items.addons.map((item, idx) => (
            <InfoRow 
                key={idx}
                label={item.label}
                value={formatPrice(item.value)}
                isHighlight={item.isDiscount}
            />
        ))}

        <div className="my-4 border-t border-dashed border-gray-300"></div>

        <Typography variant="body1" className="text-ais-greenText font-medium mb-1">ค่าบริการ</Typography>
        <InfoRow 
            label="ชำระค่าแพ็กเกจล่วงหน้า" 
            value={formatPrice(items.serviceFee)} 
        />
      </div>
    </div>
  );
};