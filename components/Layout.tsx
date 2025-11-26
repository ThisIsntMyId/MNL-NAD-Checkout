import React from 'react';
import { NavLink } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#f2f7f4] text-gray-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Logo Placeholder */}
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-lg">
              N
            </div>
            <span className="font-bold text-xl tracking-tight">NovaLife<span className="text-brand-500">+</span></span>
          </div>

          {/* Navigation for Demo Purposes */}
          <nav className="hidden sm:flex gap-1 bg-gray-100 p-1 rounded-lg">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `px-3 py-1.5 text-xs font-medium rounded-md transition-all ${isActive ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-900'}`
              }
            >
              Express Checkout
            </NavLink>
            <NavLink 
              to="/appointment" 
              className={({ isActive }) => 
                `px-3 py-1.5 text-xs font-medium rounded-md transition-all ${isActive ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-900'}`
              }
            >
              Consultation Flow
            </NavLink>
          </nav>
          
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
            JD
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {children}
      </main>

      {/* Footer Mobile Nav for Demo */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 flex justify-center gap-2 z-50">
         <NavLink 
              to="/" 
              className={({ isActive }) => 
                `px-3 py-2 text-xs font-medium rounded-md transition-all ${isActive ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`
              }
            >
              Simple
            </NavLink>
            <NavLink 
              to="/appointment" 
              className={({ isActive }) => 
                `px-3 py-2 text-xs font-medium rounded-md transition-all ${isActive ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`
              }
            >
              With Appt
            </NavLink>
      </div>
    </div>
  );
};