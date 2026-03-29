import React from 'react';
import { resumeData } from '../data/index.js';

const Footer = () => {
  const { profile } = resumeData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 pt-10 border-t border-slate-800/50">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-sm text-slate-400">© {currentYear} {profile.name}</p>
          <p className="text-xs text-slate-600 mt-1">Built with React</p>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="text-xs text-slate-400 hover:text-violet-400 transition-colors">Privacy</a>
          <span className="text-slate-600">•</span>
          <a href="#" className="text-xs text-slate-400 hover:text-violet-400 transition-colors">Terms</a>
          <span className="text-slate-600">•</span>
          <a href="#" className="text-xs text-slate-400 hover:text-violet-400 transition-colors">Contact</a>
        </div>
      </div>
      <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-violet-500/20 to-transparent"></div>
    </footer>
  );
};

export default Footer;
