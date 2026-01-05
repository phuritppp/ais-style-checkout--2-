import React, { useEffect, useState } from 'react';
import { OrderService } from '../services/api';
import { OrderSummary } from '../types';
import { Header } from '../components/layout/Header';
import { Button } from '../components/base/Button';
import { Typography } from '../components/base/Typography';
import { ProductCard } from '../components/features/ProductCard';
import { QRCodeSection } from '../components/features/QRCodeSection';
import { PriceSummary } from '../components/features/PriceSummary';
import { TotalBlock } from '../components/features/TotalBlock';
import { TradeInBanner } from '../components/features/TradeInBanner';

export const SummaryPage: React.FC = () => {
  const [order, setOrder] = useState<OrderSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSavedToast, setShowSavedToast] = useState(true);

  useEffect(() => {
    OrderService.getOrderSummary().then(data => {
      setOrder(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center text-ais-primary">Loading...</div>;
  if (!order) return <div>Error loading order</div>;

  return (
    <div className="min-h-screen bg-[#F8F8F8] pb-32 md:pb-20 font-sans">
      <Header />

      <main className="max-w-[1280px] mx-auto px-4 md:px-8 py-8">
        
        {/* Header Section with Download Button */}
        <div className="flex justify-between items-center mb-6">
            <Typography variant="h2" weight="bold" className="text-ais-dark text-2xl md:text-3xl">ข้อมูลโปรโมชัน</Typography>
            
            {/* Download Button */}
            <Button variant="pill" className="bg-ais-primary hover:bg-[#7bc436] text-white gap-2 inline-flex items-center px-4 py-2 shadow-none rounded-full transition-transform hover:scale-105">
                <span className="text-sm font-medium">ดาวน์โหลดภาพหน้าจอ</span>
                <div className="bg-white rounded-full p-0.5 w-4 h-4 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-ais-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </Button>
        </div>

        {/* Layout: Mobile uses Flex Column, Desktop uses Grid */}
        <div className="flex flex-col md:grid md:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Left Column Area */}
          <div className="flex flex-col gap-6 md:col-span-5 lg:col-span-5">
             
             {/* Order 1 on Mobile: Product Card */}
             {/* Order 2 on Desktop: Product Card */}
             <div className="order-1 md:order-2">
                 <ProductCard product={order.product} />
             </div>

             {/* Order 2 on Mobile: QR Code Section */}
             {/* Order 1 on Desktop: QR Code Section */}
             <div className="order-2 md:order-1">
                 <QRCodeSection refId={order.refId} />
             </div>
          </div>

          {/* Right Column Area: Price Summary */}
          <div className="order-3 md:col-span-7 lg:col-span-7 bg-white p-6 md:p-8 rounded-xl shadow-card h-fit">
            <PriceSummary items={order.priceBreakdown} />
            <TotalBlock total={order.totalDue} saved={order.totalSaved} />
            {order.tradeInOffer && <TradeInBanner data={order.tradeInOffer} />}
          </div>

        </div>
      </main>

      {/* Static Toast Notification (Bottom Center) */}
      {showSavedToast && (
          <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-50 animate-bounce md:animate-none w-max">
              <div className="bg-[#EFF9E9] border border-[#d4eac4] text-ais-dark px-6 py-3 rounded-full shadow-float flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-ais-dark flex items-center justify-center">
                      <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                  </div>
                  <span className="font-medium text-sm">บันทึกรูปสำเร็จ</span>
              </div>
          </div>
      )}

      {/* Sticky Bottom Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] z-40">
        <div className="max-w-[1280px] mx-auto flex justify-end">
           <Button variant="contained" className="w-full md:w-auto md:min-w-[280px] text-lg py-3 bg-ais-primary rounded-full hover:bg-[#7bc436] font-medium">
             เพิ่มในรายการของฉัน
           </Button>
        </div>
      </div>
    </div>
  );
};