import React from 'react';
import { Menu, Bell, ChevronDown, Search, Moon, Sun } from 'lucide-react';
import { Page } from '../types';

interface HeaderProps {
  activePage: Page;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  toggleSidebar: () => void;
}

export function Header({ activePage, isDarkMode, setIsDarkMode, toggleSidebar }: HeaderProps) {
  return (
    <header className="h-[72px] bg-white dark:bg-[#1E293B] border-b border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between px-8 shrink-0 z-10 sticky top-0 transition-colors">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden text-[#64748B] dark:text-[#94A3B8] hover:bg-[#F8FAFC] dark:hover:bg-[#0F172A] p-2 rounded-lg transition-colors"
        >
          <Menu size={20} />
        </button>
        
        <div className="hidden md:flex items-center relative w-full max-w-[480px]">
          <Search size={16} className="absolute left-3 text-[#94A3B8]" />
          <input 
            type="text" 
            placeholder="Search transactions, customers, or items..." 
            className="w-full pl-9 pr-16 py-2 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] rounded-lg text-[14px] text-[#1E293B] dark:text-[#F1F5F9] placeholder-[#94A3B8] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all"
          />
          <div className="absolute right-3 flex items-center gap-1">
            <kbd className="hidden sm:inline-flex items-center justify-center px-1.5 py-0.5 border border-[#E2E8F0] dark:border-[#334155] rounded text-[10px] font-medium text-[#94A3B8] bg-[#F8FAFC] dark:bg-[#1E293B]">⌘</kbd>
            <kbd className="hidden sm:inline-flex items-center justify-center px-1.5 py-0.5 border border-[#E2E8F0] dark:border-[#334155] rounded text-[10px] font-medium text-[#94A3B8] bg-[#F8FAFC] dark:bg-[#1E293B]">K</kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="relative text-[#64748B] dark:text-[#94A3B8] hover:text-[#1E293B] dark:hover:text-white transition-colors"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="relative text-[#64748B] dark:text-[#94A3B8] hover:text-[#1E293B] dark:hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-[#EF4444] rounded-full border-2 border-white dark:border-[#1E293B]"></span>
        </button>
        
        <div className="h-8 w-px bg-[#E2E8F0] dark:bg-[#334155]"></div>
        
        <button className="flex items-center gap-3 hover:bg-[#F8FAFC] dark:hover:bg-[#0F172A] p-1.5 rounded-lg transition-colors">
          <div className="w-8 h-8 rounded-full bg-[#0057FF] flex items-center justify-center text-white text-[13px] font-medium">
            SI
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-[14px] font-medium text-[#1E293B] dark:text-[#F1F5F9] leading-tight">Sadman Islam</span>
            <span className="text-[12px] text-[#64748B] dark:text-[#94A3B8]">Store Manager</span>
          </div>
          <ChevronDown size={16} className="text-[#94A3B8] ml-1" />
        </button>
      </div>
    </header>
  );
}
