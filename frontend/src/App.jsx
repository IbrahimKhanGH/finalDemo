// src/App.jsx

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ShipmentsProvider } from './contexts/ShipmentsContext';
import Dashboard from './pages/Dashboard';

const App = () => (
  <BrowserRouter>
    <ShipmentsProvider>
      <Dashboard />
    </ShipmentsProvider>
  </BrowserRouter>
);

export default App;
