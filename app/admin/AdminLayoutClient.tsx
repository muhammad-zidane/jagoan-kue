'use client';

import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-cream font-sans text-text-dark">
      {/* Mobile Backdrop */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <AdminSidebar 
        isOpen={isMobileSidebarOpen} 
        onClose={() => setIsMobileSidebarOpen(false)} 
      />

      {/* MAIN CONTENT AREA */}
      <div className="md:ml-[220px] flex-1 flex flex-col min-h-screen w-full">
        {/* TOPBAR */}
        <header className="bg-white px-4 md:px-7 py-4 flex items-center justify-between border-b border-cream-dark sticky top-0 z-30">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger Button */}
            <button 
              className="md:hidden p-2 text-brown-dark hover:bg-cream rounded-lg transition"
              onClick={() => setIsMobileSidebarOpen(true)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-xl md:text-2xl font-extrabold text-brown-dark">Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-[13px] text-gray-500 mr-2">{new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <button className="w-9 h-9 md:w-10 md:h-10 rounded-full border-[1.5px] border-[#EDE0D4] text-gray-500 text-base flex items-center justify-center hover:bg-cream transition">🔔</button>
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-pink text-white text-[13px] font-bold flex items-center justify-center cursor-pointer">AD</div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="p-4 md:p-7 flex-1 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
