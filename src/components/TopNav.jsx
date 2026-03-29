import React, { useState } from 'react';
import { Download, Printer, Menu } from 'lucide-react';

const TopNav = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/50 border-b border-slate-800/50 px-8 py-4">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        {/* Left Section - Logo */}
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              Portfolio
            </h1>
            <p className="text-xs text-slate-500">Software Engineer · AI Enthusiast · Problem Solver</p>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center hover:bg-slate-800/70 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Menu size={20} className="text-white" />
        </button>

        {/* Right Section - Action Buttons */}
        <div className="hidden lg:flex items-center space-x-3">
          <button className="px-4 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white hover:border-violet-500/50 hover:bg-slate-800/70 transition-all duration-300 flex items-center space-x-2">
            <Download size={16} />
            <span className="text-sm font-medium">Download</span>
          </button>

          <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium hover:from-blue-400 hover:to-violet-400 hover:scale-105 transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30">
            <Printer size={16} />
            <span className="text-sm">Print</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden mt-4 pt-4 border-t border-slate-800/50">
          <div className="flex flex-col space-y-3">
            <button className="px-4 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white hover:border-violet-500/50 hover:bg-slate-800/70 transition-all duration-300 flex items-center space-x-2">
              <Download size={16} />
              <span className="text-sm font-medium">Download</span>
            </button>

            <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium hover:from-blue-400 hover:to-violet-400 hover:scale-105 transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30">
              <Printer size={16} />
              <span className="text-sm">Print</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default TopNav;