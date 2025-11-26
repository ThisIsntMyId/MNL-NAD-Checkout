import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import CheckoutStandard from './pages/CheckoutStandard';
import CheckoutAppointment from './pages/CheckoutAppointment';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<CheckoutStandard />} />
        <Route path="/appointment" element={<CheckoutAppointment />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;