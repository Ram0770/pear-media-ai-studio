import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 z-50 glass-panel border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-pear-green text-pear-dark p-2 rounded-lg">
              <Sparkles size={20} className="font-bold" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Pear Media AI Studio
            </span>
          </div>
          <div>
            <span className="text-xs font-medium px-3 py-1 bg-white/10 rounded-full text-gray-300 shadow-inner">
              Production Ready
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
