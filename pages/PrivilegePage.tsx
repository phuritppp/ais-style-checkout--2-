import React, { useEffect, useState } from 'react';
import { Header } from '../components/layout/Header';
import { Typography } from '../components/base/Typography';
import { Input } from '../components/base/Input';
import { Button } from '../components/base/Button';
import { Select } from '../components/base/Select';
import { Card } from '../components/base/Card';
import { RangeSlider } from '../components/base/RangeSlider';
import { ProductGridItem } from '../components/features/ProductGridItem';
import { OrderService } from '../services/api';
import { Product } from '../types';

export const PrivilegePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    OrderService.getPrivilegeProducts().then(setProducts);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F8F8] pb-24 font-sans">
      {/* Header in Guest Mode (Not Logged In) with Mobile Title */}
      <Header isLoggedIn={false} title="เช็คสิทธิพิเศษเฉพาะคุณ" showBack={true} />
      
      <main className="max-w-[800px] mx-auto px-4 md:px-0 py-6 md:py-8">
        
        {/* Title (Desktop Only) */}
        <div className="hidden md:block text-center mb-8">
            <Typography variant="h2" weight="bold" className="text-ais-dark text-2xl md:text-3xl">
                เช็คสิทธิพิเศษเฉพาะคุณ
            </Typography>
        </div>

        {/* Check Privilege Form */}
        <Card className="bg-white border border-gray-100 shadow-sm mb-8 relative overflow-hidden" padding="lg">
             {/* Decorative Background for Card */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-ais-primary/5 rounded-bl-full -mr-10 -mt-10 pointer-events-none"></div>

            <div className="flex flex-col gap-5 relative z-10">
                <div>
                   <Typography variant="body2" className="mb-2 text-ais-text font-medium">เบอร์โทรศัพท์ / อินเทอร์เน็ต</Typography>
                   <Input placeholder="ระบุหมายเลข..." fullWidth className="h-12 text-lg" />
                </div>
                
                <Button variant="contained" fullWidth className="h-12 bg-ais-primary hover:bg-[#7bc436] text-lg font-bold shadow-md">
                    ตรวจสอบสิทธิ์
                </Button>
                
                <div className="flex items-center gap-4 py-1">
                    <div className="h-px bg-gray-200 flex-1"></div>
                    <Typography variant="body2" className="text-gray-400 text-xs">หรือ</Typography>
                    <div className="h-px bg-gray-200 flex-1"></div>
                </div>

                <Button variant="outlined" fullWidth className="h-12 border-ais-primary text-ais-primary flex items-center justify-center gap-2 hover:bg-ais-light">
                     <div className="w-6 h-6 bg-ais-primary rounded-full text-white text-[10px] flex items-center justify-center font-bold shadow-sm">my</div>
                     <span className="font-medium">เข้าสู่ระบบด้วย myAIS</span>
                </Button>
            </div>
        </Card>

        {/* Banners Section */}
        <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-6 bg-ais-primary rounded-full"></div>
                <Typography variant="h2" weight="bold" className="text-ais-dark text-xl">
                    ช้อปคุ้มๆ ที่ AIS
                </Typography>
            </div>

            <div className="space-y-5">
                {/* Banner 1: Hot Deal (More Realistic) */}
                <div className="w-full rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all cursor-pointer group">
                    <div className="bg-gradient-to-r from-[#113C30] to-[#1E5D4B] h-40 relative flex items-center justify-between px-6 overflow-hidden">
                         {/* Content */}
                         <div className="text-white z-10 w-2/3">
                             <div className="inline-block bg-[#D3E836] text-[#164538] text-[10px] font-bold px-2 py-0.5 rounded mb-2">HOT DEAL</div>
                             <Typography variant="caption" className="text-[#85BD3E] mb-1 font-medium">คุ้มที่ 1 ส่วนลดค่าเครื่อง</Typography>
                             <Typography variant="h2" className="text-white text-2xl md:text-3xl font-bold leading-tight mb-2">รับส่วนลดค่าเครื่อง<br/>สูงสุด 50%</Typography>
                             <Typography variant="body2" className="text-white/70 text-xs">เงื่อนไขเป็นไปตามที่บริษัทกำหนด</Typography>
                         </div>
                         
                         {/* Realistic Phone Image Mockup */}
                         <div className="absolute -right-4 bottom-[-20px] w-48 h-48 z-10 transform group-hover:scale-105 transition-transform duration-500">
                             <img src="https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/iphone-16-pro-natural-titanium-select?wid=470&hei=556&fmt=png-alpha&.v=1724447039563" className="w-full h-full object-contain drop-shadow-2xl" alt="Phone" />
                         </div>
                         
                         {/* Abstract BG Pattern */}
                         <div className="absolute right-0 top-0 h-full w-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    </div>
                </div>

                {/* Banner 2: Point Redeem (More Realistic) */}
                <div className="w-full rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all cursor-pointer bg-white border border-gray-100">
                    <div className="bg-gradient-to-r from-purple-50 to-white p-4 border-b border-purple-100">
                        <Typography variant="caption" className="text-purple-600 font-bold">คุ้มที่ 2 ใช้พอยท์แลกรับส่วนลด</Typography>
                    </div>
                    <div className="p-4 flex flex-col md:flex-row gap-4">
                         <div className="flex-1 bg-gradient-to-br from-[#FFF0F5] to-white rounded-xl p-4 flex items-center gap-4 border border-pink-100 shadow-sm relative overflow-hidden group">
                             <div className="w-12 h-12 rounded-full bg-[#E6007E] text-white flex items-center justify-center font-bold text-xl shadow-md z-10">P</div>
                             <div className="z-10">
                                 <Typography variant="body2" className="font-bold text-gray-800">AIS Points</Typography>
                                 <Typography variant="h3" className="font-bold text-[#E6007E]">แลกส่วนลด</Typography>
                             </div>
                             <div className="absolute right-[-10px] bottom-[-10px] w-20 h-20 bg-[#E6007E] rounded-full opacity-10 group-hover:scale-150 transition-transform"></div>
                         </div>
                         <div className="flex-1 bg-gradient-to-br from-[#F3F0FF] to-white rounded-xl p-4 flex items-center gap-4 border border-purple-100 shadow-sm relative overflow-hidden group">
                              <div className="w-12 h-12 rounded-full bg-[#5D2E8E] text-white flex items-center justify-center font-bold text-xl shadow-md z-10">%</div>
                              <div className="z-10">
                                 <Typography variant="body2" className="font-bold text-gray-800">Serenade</Typography>
                                 <Typography variant="h3" className="font-bold text-[#5D2E8E]">On Top</Typography>
                             </div>
                             <div className="absolute right-[-10px] bottom-[-10px] w-20 h-20 bg-[#5D2E8E] rounded-full opacity-10 group-hover:scale-150 transition-transform"></div>
                         </div>
                    </div>
                </div>

                {/* Banner 3: Trade In */}
                <div className="w-full rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all cursor-pointer bg-[#F0FDF4] border border-green-100 p-6 flex items-center justify-between relative">
                     <div className="z-10">
                        <Typography variant="caption" className="text-green-600 font-bold mb-1 uppercase tracking-wider">Trade In</Typography>
                        <Typography variant="h3" className="text-ais-dark font-bold text-xl">เก่าแลกใหม่</Typography>
                        <Typography variant="body1" className="text-green-700">รับส่วนลดเพิ่มสูงสุด 10,000.-</Typography>
                     </div>
                     <div className="bg-white p-3 rounded-full shadow-md z-10">
                        <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                     </div>
                     {/* Decorative Line */}
                     <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-green-600"></div>
                </div>
            </div>
        </div>

        {/* Filter & Product Section */}
        <div className="bg-white p-5 md:p-8 rounded-2xl shadow-card border border-gray-50">
            <div className="flex justify-between items-center mb-6 cursor-pointer">
                 <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-ais-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                    <Typography variant="h3" weight="bold" className="text-ais-text text-lg">
                        ตัวกรองสินค้า
                    </Typography>
                 </div>
            </div>
            
            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div>
                    <Typography variant="body2" weight="bold" className="mb-2 block text-ais-text">แบรนด์</Typography>
                    <Select 
                        placeholder="ทั้งหมด"
                        options={[
                            {value: 'apple', label: 'Apple'},
                            {value: 'samsung', label: 'Samsung'},
                            {value: 'huawei', label: 'Huawei'},
                        ]} 
                        className="bg-gray-50 border-gray-200"
                    />
                </div>
                <div>
                    <Typography variant="body2" weight="bold" className="mb-2 block text-ais-text">ความจุ</Typography>
                    <Select 
                        placeholder="ทั้งหมด"
                        options={[
                            {value: '128', label: '128 GB'},
                            {value: '256', label: '256 GB'},
                            {value: '512', label: '512 GB'},
                        ]} 
                        className="bg-gray-50 border-gray-200"
                    />
                </div>
                <div>
                    <Typography variant="body2" weight="bold" className="mb-2 block text-ais-text">ช่วงราคา</Typography>
                    <RangeSlider min={0} max={50000} />
                </div>
            </div>
            
            {/* Product Grid Header */}
            <div className="flex justify-between items-end mb-6">
                 <div>
                    <Typography variant="h3" weight="bold" className="text-ais-text text-xl">สินค้าแนะนำ</Typography>
                    <Typography variant="caption" className="text-gray-400">พบ {products.length} รายการ</Typography>
                 </div>
                 <button className="text-ais-primary text-sm font-medium hover:underline flex items-center gap-1">
                    ดูทั้งหมด
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                 </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {products.map(product => (
                    <ProductGridItem 
                        key={product.id}
                        imageUrl={product.imageUrl}
                        name={product.name}
                        price={product.price}
                        originalPrice={product.originalPrice}
                    />
                ))}
            </div>
            
            {/* Load More */}
            <div className="mt-10 flex justify-center">
                 <Button variant="outlined" className="px-8 border-gray-300 text-gray-500 hover:border-ais-primary hover:text-ais-primary">
                    โหลดเพิ่มเติม
                 </Button>
            </div>
        </div>
      </main>
    </div>
  );
};