import React from 'react';
import { Card } from '../base/Card';
import { Typography } from '../base/Typography';

interface TotalBlockProps {
  total: number;
  saved: number;
}

export const TotalBlock: React.FC<TotalBlockProps> = ({ total, saved }) => {
  return (
    <Card className="bg-ais-light rounded-xl mt-8 border-none" padding="lg">
      <div className="flex justify-between items-start mb-2">
        <Typography variant="h3" weight="bold" className="text-ais-text text-lg md:text-xl">ยอดชำระโดยประมาณ</Typography>
        <div className="text-right">
             <Typography variant="h2" weight="bold" className="text-ais-text text-2xl md:text-3xl">{total.toLocaleString()} บาท</Typography>
             <Typography variant="caption" className="text-gray-400 text-xs mt-1">ราคารวม VAT 7%</Typography>
        </div>
      </div>
      
      {/* White Pill for Saved Amount */}
      <div className="bg-white rounded-lg p-3 px-4 flex justify-between items-center mt-4 shadow-sm">
         <div className="flex items-center gap-3">
             <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-sm">🎉</div>
             <Typography variant="body1" weight="medium" className="text-ais-dark text-base">ประหยัดไปแล้ว</Typography>
         </div>
         <Typography variant="h3" weight="bold" className="text-ais-dark text-lg md:text-xl">
            {saved < 0 ? `${saved.toLocaleString()} บาท` : `- ${Math.abs(saved).toLocaleString()} บาท`}
         </Typography>
      </div>
    </Card>
  );
};