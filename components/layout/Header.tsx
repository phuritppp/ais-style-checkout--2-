import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Typography } from '../base/Typography';

interface HeaderProps {
  isLoggedIn?: boolean;
  title?: string; // For mobile app header style
  showBack?: boolean;
}

// Sub-component: Top Dark Bar
const TopBar: React.FC = () => (
  <div className="bg-ais-dark text-white w-full hidden md:block">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-2.5 flex justify-between items-start md:items-center h-12">
      <div className="flex flex-col gap-0">
        <Typography variant="body2" className="text-white font-medium text-base leading-tight tracking-wide">
            เอไอเอสช็อป สาขาสยามพารากอน
        </Typography>
        <Typography variant="caption" className="opacity-80 text-xs font-light text-gray-100 tracking-wide mt-0.5">
            ราคาวันที่ 12 ก.ย. 68
        </Typography>
      </div>

      <div className="flex items-center gap-4">
        {/* Moon Icon with Badge */}
        <button className="text-white hover:opacity-80 relative p-1">
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <span className="text-xs">🌙</span>
            </div>
            <span className="absolute -top-0.5 -right-0.5 bg-[#ff0000] text-white text-[9px] font-bold h-3.5 min-w-[14px] px-0.5 rounded-full flex items-center justify-center border border-ais-dark shadow-sm font-sans">
              00
            </span>
        </button>

        {/* Language Flag (GB/TH) */}
        <div className="w-6 h-6 rounded-full overflow-hidden border-2 border-white/20 cursor-pointer relative shadow-sm">
            <div className="flex flex-col h-full w-full">
              <div className="h-[16%] bg-[#A51931] w-full"></div>
              <div className="h-[16%] bg-[#F4F5F8] w-full"></div>
              <div className="h-[36%] bg-[#2D2A4A] w-full"></div>
              <div className="h-[16%] bg-[#F4F5F8] w-full"></div>
              <div className="h-[16%] bg-[#A51931] w-full"></div>
            </div>
        </div>
      </div>
    </div>
  </div>
);

// Sub-component: Mobile App Header (Only visible on mobile when title is provided)
const MobileAppHeader: React.FC<{ title: string; showBack: boolean }> = ({ title, showBack }) => (
    <div className="bg-ais-dark text-white px-4 py-3 flex items-center gap-3 md:hidden sticky top-0 z-50 shadow-md">
        {showBack && (
            <Link to="/" className="p-1 -ml-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </Link>
        )}
        <Typography variant="h3" className="text-white font-medium text-lg flex-1 truncate">
            {title}
        </Typography>
         {/* Language Toggle for Mobile */}
         <div className="w-5 h-5 rounded-full overflow-hidden border border-white/30">
             <div className="flex flex-col h-full w-full">
              <div className="h-[16%] bg-[#A51931] w-full"></div>
              <div className="h-[16%] bg-[#F4F5F8] w-full"></div>
              <div className="h-[36%] bg-[#2D2A4A] w-full"></div>
              <div className="h-[16%] bg-[#F4F5F8] w-full"></div>
              <div className="h-[16%] bg-[#A51931] w-full"></div>
            </div>
         </div>
    </div>
  );


// Sub-component: User Status Bar (Web View)
const UserBar: React.FC<{ isLoggedIn: boolean }> = ({ isLoggedIn }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'text-ais-primary font-bold' : 'text-gray-500 hover:text-ais-primary';

  return (
    <div className="bg-ais-light border-b border-gray-100/50 w-full hidden md:block">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-2 flex justify-between items-center">
        {/* Navigation Links (Demo Purpose) */}
        <div className="flex-1 flex gap-6 text-sm">
           <Link to="/" className={`transition-colors ${isActive('/')}`}>
              หน้าสรุปรายการ
           </Link>
           <Link to="/privilege" className={`transition-colors ${isActive('/privilege')}`}>
              สิทธิพิเศษ
           </Link>
        </div>

        {isLoggedIn ? (
          <button className="flex items-center gap-2 bg-ais-primary text-white pl-1 pr-3 py-1 rounded-full text-sm font-medium shadow-sm hover:brightness-105 transition-all">
              <div className="w-6 h-6 rounded-full bg-[#dcecb5] flex items-center justify-center relative overflow-hidden ring-1 ring-white/30">
                <span className="text-sm scale-110">😊</span>
              </div>
              <Typography variant="body2" className="text-white text-xs md:text-sm font-medium pt-0.5">
                088-888-8888
              </Typography>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white ml-0.5 opacity-90" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
          </button>
        ) : (
          <div className="flex gap-3 text-sm">
               <button className="text-ais-primary font-bold hover:underline">เข้าสู่ระบบ</button>
               <span className="text-gray-300">|</span>
               <button className="text-ais-text hover:text-ais-primary transition-colors">สมัครสมาชิก</button>
          </div>
        )}
      </div>
    </div>
  );
};

export const Header: React.FC<HeaderProps> = ({ isLoggedIn = true, title = "เช็คสิทธิพิเศษ", showBack = true }) => {
  return (
    <>
      <header className="hidden md:block sticky top-0 z-50 shadow-sm font-sans bg-white">
        <TopBar />
        <UserBar isLoggedIn={isLoggedIn} />
      </header>
      <MobileAppHeader title={title} showBack={showBack} />
    </>
  );
};
