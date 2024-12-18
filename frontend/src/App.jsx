// src/App.jsx

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ShipmentsProvider } from './contexts/ShipmentsContext';
import Dashboard from './pages/Dashboard';
import Shipments from './pages/Shipments';

const App = () => (
  <BrowserRouter>
    <ShipmentsProvider>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/shipments" element={<Shipments />} />
        {/* Add placeholder routes for other pages */}
        <Route path="/sensors" element={<Navigate to="/" />} />
        <Route path="/lsp" element={<Navigate to="/" />} />
        <Route path="/locations" element={<Navigate to="/" />} />
        <Route path="/analytics" element={<Navigate to="/" />} />
        <Route path="/financials" element={<Navigate to="/" />} />
        <Route path="/settings" element={<Navigate to="/" />} />
      </Routes>
    </ShipmentsProvider>
  </BrowserRouter>
);

export default App;
