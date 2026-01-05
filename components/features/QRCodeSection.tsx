import React from 'react';
import { Typography } from '../base/Typography';

interface QRCodeSectionProps {
  refId: string;
}

export const QRCodeSection: React.FC<QRCodeSectionProps> = ({ refId }) => {
  return (
    <div className="
      flex flex-col items-center justify-center text-center
      p-8 rounded-xl
      bg-white md:bg-[#F8F9FB]
      shadow-[0_2px_12px_rgba(0,0,0,0.06)] md:shadow-none
      border border-gray-100 md:border-none
      h-full min-h-[320px]
    ">
      {/* QR Code Image Container */}
      <div className="bg-white p-0 md:p-4 rounded-xl mb-4 md:mb-6">
        {/* Realistic QR Code SVG */}
        <svg viewBox="0 0 33 33" className="w-40 h-40 text-black shape-rendering-crispEdges">
          <rect x="0" y="0" width="33" height="33" fill="white" />
          {/* Position Patterns (Top-Left, Top-Right, Bottom-Left) */}
          <path d="M3,3 h7 v7 h-7 z M4,4 v5 h5 v-5 z M5,5 h3 v3 h-3 z" fill="currentColor"/>
          <path d="M23,3 h7 v7 h-7 z M24,4 v5 h5 v-5 z M25,5 h3 v3 h-3 z" fill="currentColor"/>
          <path d="M3,23 h7 v7 h-7 z M4,24 v5 h5 v-5 z M5,25 h3 v3 h-3 z" fill="currentColor"/>
          
          {/* Mock Data Dots - Top Section */}
          <rect x="11" y="3" width="1" height="1" fill="currentColor" />
          <rect x="13" y="3" width="1" height="1" fill="currentColor" />
          <rect x="15" y="3" width="1" height="1" fill="currentColor" />
          <rect x="17" y="3" width="1" height="1" fill="currentColor" />
          <rect x="19" y="3" width="1" height="1" fill="currentColor" />
          
          <rect x="12" y="5" width="1" height="1" fill="currentColor" />
          <rect x="14" y="5" width="1" height="1" fill="currentColor" />
          <rect x="16" y="5" width="1" height="1" fill="currentColor" />
          <rect x="18" y="5" width="1" height="1" fill="currentColor" />
          <rect x="20" y="5" width="1" height="1" fill="currentColor" />
          
          <rect x="11" y="7" width="1" height="1" fill="currentColor" />
          <rect x="13" y="7" width="1" height="1" fill="currentColor" />
          <rect x="15" y="7" width="1" height="1" fill="currentColor" />
          <rect x="17" y="7" width="1" height="1" fill="currentColor" />
          <rect x="19" y="7" width="1" height="1" fill="currentColor" />

          {/* Side Data */}
          <rect x="3" y="11" width="1" height="1" fill="currentColor" />
          <rect x="5" y="11" width="1" height="1" fill="currentColor" />
          <rect x="7" y="11" width="1" height="1" fill="currentColor" />
          <rect x="9" y="11" width="1" height="1" fill="currentColor" />
          <rect x="3" y="13" width="1" height="1" fill="currentColor" />
          <rect x="5" y="13" width="1" height="1" fill="currentColor" />
          <rect x="7" y="13" width="1" height="1" fill="currentColor" />
          <rect x="9" y="13" width="1" height="1" fill="currentColor" />

          {/* Random noise for main data area */}
          <rect x="12" y="12" width="1" height="1" fill="currentColor" />
          <rect x="14" y="12" width="1" height="1" fill="currentColor" />
          <rect x="16" y="12" width="1" height="1" fill="currentColor" />
          <rect x="18" y="12" width="1" height="1" fill="currentColor" />
          <rect x="20" y="12" width="1" height="1" fill="currentColor" />
          <rect x="22" y="12" width="1" height="1" fill="currentColor" />
          <rect x="24" y="12" width="1" height="1" fill="currentColor" />
          <rect x="26" y="12" width="1" height="1" fill="currentColor" />
          <rect x="28" y="12" width="1" height="1" fill="currentColor" />

          <rect x="13" y="14" width="1" height="1" fill="currentColor" />
          <rect x="15" y="14" width="1" height="1" fill="currentColor" />
          <rect x="17" y="14" width="1" height="1" fill="currentColor" />
          <rect x="19" y="14" width="1" height="1" fill="currentColor" />
          <rect x="21" y="14" width="1" height="1" fill="currentColor" />
          <rect x="23" y="14" width="1" height="1" fill="currentColor" />
          <rect x="25" y="14" width="1" height="1" fill="currentColor" />
          <rect x="27" y="14" width="1" height="1" fill="currentColor" />
          <rect x="29" y="14" width="1" height="1" fill="currentColor" />

          <rect x="12" y="16" width="1" height="1" fill="currentColor" />
          <rect x="14" y="16" width="1" height="1" fill="currentColor" />
          <rect x="16" y="16" width="1" height="1" fill="currentColor" />
          <rect x="18" y="16" width="1" height="1" fill="currentColor" />
          <rect x="20" y="16" width="1" height="1" fill="currentColor" />
          <rect x="22" y="16" width="1" height="1" fill="currentColor" />
          <rect x="24" y="16" width="1" height="1" fill="currentColor" />
          <rect x="26" y="16" width="1" height="1" fill="currentColor" />
          <rect x="28" y="16" width="1" height="1" fill="currentColor" />

          <rect x="13" y="18" width="1" height="1" fill="currentColor" />
          <rect x="15" y="18" width="1" height="1" fill="currentColor" />
          <rect x="17" y="18" width="1" height="1" fill="currentColor" />
          <rect x="19" y="18" width="1" height="1" fill="currentColor" />
          <rect x="21" y="18" width="1" height="1" fill="currentColor" />
          <rect x="23" y="18" width="1" height="1" fill="currentColor" />
          <rect x="25" y="18" width="1" height="1" fill="currentColor" />
          <rect x="27" y="18" width="1" height="1" fill="currentColor" />
          <rect x="29" y="18" width="1" height="1" fill="currentColor" />

          <rect x="12" y="20" width="1" height="1" fill="currentColor" />
          <rect x="14" y="20" width="1" height="1" fill="currentColor" />
          <rect x="16" y="20" width="1" height="1" fill="currentColor" />
          <rect x="18" y="20" width="1" height="1" fill="currentColor" />
          <rect x="20" y="20" width="1" height="1" fill="currentColor" />
          <rect x="22" y="20" width="1" height="1" fill="currentColor" />
          <rect x="24" y="20" width="1" height="1" fill="currentColor" />
          <rect x="26" y="20" width="1" height="1" fill="currentColor" />
          <rect x="28" y="20" width="1" height="1" fill="currentColor" />
          
          <rect x="12" y="24" width="1" height="1" fill="currentColor" />
          <rect x="14" y="24" width="1" height="1" fill="currentColor" />
          <rect x="16" y="24" width="1" height="1" fill="currentColor" />
          <rect x="18" y="24" width="1" height="1" fill="currentColor" />
          <rect x="20" y="24" width="1" height="1" fill="currentColor" />
          
           {/* Bottom Right Alignment Pattern */}
           <path d="M23,23 h5 v5 h-5 z M24,24 v3 h3 v-3 z" fill="currentColor" />

        </svg>
      </div>

      <Typography variant="body1" weight="bold" className="mb-1 text-ais-text text-base md:text-lg">
        หมายเลขอ้างอิง: {refId}
      </Typography>
      <Typography variant="caption" className="text-gray-400 font-light text-xs md:text-sm">
        กรุณาแสดง QR code ให้พนักงานสาขา
      </Typography>
    </div>
  );
};