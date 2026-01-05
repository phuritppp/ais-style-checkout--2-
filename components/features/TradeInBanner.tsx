import React from 'react';
import { Card } from '../base/Card';
import { Typography } from '../base/Typography';

interface TradeInProps {
  data: {
    maxVal: number;
    title: string;
    description: string;
  };
}

export const TradeInBanner: React.FC<TradeInProps> = ({ data }) => {
  return (
    <Card className="mt-4 border border-gray-100 flex items-start md:items-center gap-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)]" padding="md">
      <div className="flex-shrink-0 relative mt-1 md:mt-0">
         {/* Custom Icon: Phones swapping */}
         <div className="w-12 h-12 relative">
             {/* Back Phone (Gray) */}
             <div className="absolute top-0 left-0 w-8 h-10 bg-gray-200 rounded border border-gray-300 transform -rotate-6 z-0"></div>
             {/* Front Phone (White/Green) */}
             <div className="absolute bottom-0 right-0 w-8 h-10 bg-white rounded border border-gray-300 z-10 flex items-center justify-center">
                <div className="w-1 h-1 bg-gray-200 rounded-full mb-6"></div>
             </div>
             {/* Green Arrow Badge */}
             <div className="absolute bottom-[-4px] left-[-4px] bg-ais-primary rounded-full p-1 border-2 border-white z-20">
                 <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                 </svg>
             </div>
         </div>
      </div>
      
      <div className="flex-1">
        <Typography variant="body2" className="leading-tight text-ais-text text-sm">
          {data.title} <br/>
          {data.description}
        </Typography>
        <Typography variant="h3" weight="bold" className="text-ais-greenText text-lg mt-0.5">
           -{data.maxVal.toLocaleString()} บาท ✨
        </Typography>
        <div className="border-t border-dashed border-gray-200 mt-2 pt-1">
            <Typography variant="caption" className="text-[10px] text-gray-400">
                ส่วนลดที่ได้ขึ้นอยู่กับสภาพเครื่องเก่าที่นำมาประเมินที่สาขา
            </Typography>
        </div>
      </div>
    </Card>
  );
};