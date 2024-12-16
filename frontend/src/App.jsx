// src/App.jsx

import React from 'react';
import { ShipmentsProvider } from './contexts/ShipmentsContext';
import Dashboard from './pages/Dashboard';

const App = () => (
  <ShipmentsProvider>
    <Dashboard />
  </ShipmentsProvider>
);

export default App;
