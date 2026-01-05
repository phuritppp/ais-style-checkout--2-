import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SummaryPage } from './pages/SummaryPage';
import { PrivilegePage } from './pages/PrivilegePage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<SummaryPage />} />
        <Route path="/privilege" element={<PrivilegePage />} />
        {/* Mock Routes for scalability */}
        <Route path="/cart" element={<div>Cart Page</div>} />
        <Route path="/profile" element={<div>Profile Page</div>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;