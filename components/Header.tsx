import React from 'react';
import { Scissors } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Scissors className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
            ClearCut AI
          </span>
        </div>
        <div className="flex items-center space-x-4">
           <a 
             href="#" 
             className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
           >
             How it works
           </a>
           <a 
             href="https://github.com" 
             target="_blank" 
             rel="noreferrer"
             className="hidden sm:block text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
           >
             Github
           </a>
        </div>
      </div>
    </header>
  );
};

export default Header;