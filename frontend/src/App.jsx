import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import Home from './pages/Home';
import FastService from './pages/services/FastService';
import Diagnostics from './pages/services/Diagnostics';
import EngineReplacement from './pages/services/EngineReplacement';
import Reclamation from './pages/services/Reclamation';

// Admin Pages
import Login from './admin/Login';
import Dashboard from './admin/Dashboard';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('admin_token');
  return token ? children : <Navigate to="/admin/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/book/fast-service" element={<FastService />} />
            <Route path="/book/diagnostics" element={<Diagnostics />} />
            <Route path="/book/engine-replacement" element={<EngineReplacement />} />
            <Route path="/book/reclamation" element={<Reclamation />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
