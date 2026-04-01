import React, { useState } from 'react';
import { 
  LayoutDashboard, ShoppingCart, Package, BarChart2, Settings, 
  ChevronDown, ChevronRight, Users, CreditCard, Box, FileText,
  ShieldAlert, UserCog
} from 'lucide-react';
import { Page } from '../types';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

export function Sidebar({ activePage, setActivePage }: SidebarProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    'SALES (POS)': true,
    'INVENTORY': true,
    'REPORTS': false,
    'SETTINGS': false,
  });

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const menu = [
    {
      label: 'MAIN',
      items: [
        { name: 'Dashboard' as Page, icon: LayoutDashboard }
      ]
    },
    {
      label: 'SALES (POS)',
      icon: ShoppingCart,
      items: [
        { name: 'Billing / POS' as Page },
        { name: 'Sales List' as Page },
        { name: 'Sale Returns' as Page },
        { name: 'Customers' as Page },
        { name: 'Suppliers' as Page },
        { name: 'Purchase Management' as Page },
      ]
    },
    {
      label: 'INVENTORY',
      icon: Box,
      items: [
        { name: 'Products List' as Page },
        { name: 'Add Product' as Page },
        { name: 'Inventory / Stock' as Page },
      ]
    },
    {
      label: 'REPORTS',
      icon: FileText,
      items: [
        { name: 'Sales Report' as Page },
        { name: 'Stock Report' as Page },
        { name: 'Customer Due Report' as Page },
        { name: 'Supplier Payable Report' as Page },
      ]
    },
    {
      label: 'SETTINGS',
      icon: Settings,
      items: [
        { name: 'User Management' as Page },
        { name: 'Settings' as Page },
      ]
    }
  ];

  return (
    <aside className="w-[280px] bg-[#0F172A] text-white flex flex-col h-full shrink-0 border-r border-[#1E293B]">
      {/* TOP - Logo */}
      <div className="p-8 flex items-center gap-3 sticky top-0 bg-[#0F172A] z-10 border-b border-[#1E293B]">
        <div className="w-8 h-8 rounded-lg bg-[#00E5A0] flex items-center justify-center text-[#0F172A] font-bold text-lg shadow-[0_0_15px_rgba(0,229,160,0.3)]">
          N
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-[20px] leading-tight text-white tracking-wide">NextSuite<span className="text-[#00E5A0]">.</span></span>
        </div>
      </div>
      
      {/* NAVIGATION */}
      <nav className="flex-1 overflow-y-auto py-6 space-y-8 custom-scrollbar px-4">
        {menu.map((section, idx) => (
          <div key={idx} className="space-y-2">
            {section.label !== 'MAIN' && (
              <div className="px-4 mb-3 text-[#64748B] uppercase text-[11px] tracking-wider font-bold">
                {section.label}
              </div>
            )}
            
            {section.label === 'MAIN' ? (
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon!;
                  const isActive = activePage === item.name;
                  return (
                    <button
                      key={item.name}
                      onClick={() => setActivePage(item.name)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-[14px] font-medium ${
                        isActive 
                          ? 'bg-[#1E293B] text-white border-l-2 border-[#00E5A0] shadow-sm' 
                          : 'text-[#94A3B8] hover:bg-[#1E293B]/50 hover:text-white border-l-2 border-transparent'
                      }`}
                    >
                      <Icon size={20} className={isActive ? 'text-[#00E5A0]' : 'text-[#64748B]'} />
                      {item.name}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = activePage === item.name;
                  return (
                    <button
                      key={item.name}
                      onClick={() => setActivePage(item.name)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-[14px] font-medium transition-all flex items-center gap-3 ${
                        isActive 
                          ? 'bg-[#1E293B] text-white border-l-2 border-[#00E5A0] shadow-sm' 
                          : 'text-[#94A3B8] hover:bg-[#1E293B]/50 hover:text-white border-l-2 border-transparent'
                      }`}
                    >
                      {isActive ? (
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00E5A0]"></div>
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-transparent"></div>
                      )}
                      {item.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* BOTTOM - Current Plan Card */}
      <div className="p-6 bg-[#0F172A] border-t border-[#1E293B]">
        <div className="flex items-center justify-between text-[#64748B] text-[12px] font-medium">
          <span>Version 1.0.0</span>
          <span className="hover:text-white cursor-pointer transition-colors">Help & Support</span>
        </div>
      </div>
    </aside>
  );
}
