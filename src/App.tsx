import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Index from './pages/Index';
import Garden from './pages/Garden';
import PetPage from './pages/PetPage';
import NotFound from './pages/NotFound';
import { AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/garden" element={<Garden />} />
            <Route path="/pet/:id" element={<PetPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
