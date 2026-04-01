import React, { useState } from 'react';
import { Search, ShoppingCart, Minus, Plus, X, Printer, CheckCircle2, User, ScanBarcode } from 'lucide-react';

export function POS() {
  const categories = ['All', 'Toiletries', 'Cleaning', 'Beverages', 'Medicine', 'Spices', 'Dairy', 'Grocery'];
  const [activeCategory, setActiveCategory] = useState('All');
  const [activePayment, setActivePayment] = useState('Cash');

  const products = [
    { code: 'LUX-075', name: 'Lux Soap 75g', price: 35, stock: 145 },
    { code: 'ARL-1KG', name: 'Ariel Detergent 1kg', price: 185, stock: 62 },
    { code: 'CCL-250', name: 'Coca-Cola 250ml', price: 25, stock: 230 },
    { code: 'DVS-175', name: 'Dove Shampoo 175ml', price: 220, stock: 8 },
    { code: 'PND-010', name: 'Panadol Extra 10pcs', price: 45, stock: 5 },
    { code: 'FNL-050', name: 'Fair & Lovely 50g', price: 135, stock: 3 },
    { code: 'DTL-075', name: 'Dettol Soap 75g', price: 55, stock: 6 },
    { code: 'PMJ-1LT', name: 'Pran Mango Juice 1L', price: 65, stock: 42 },
    { code: 'RDH-100', name: 'Radhuni Turmeric 100g', price: 45, stock: 78 },
    { code: 'NID-400', name: 'Nestle Nido 400g', price: 350, stock: 25 },
    { code: 'TSO-1LT', name: 'Teer Soybean Oil 1L', price: 185, stock: 55 },
    { code: 'FAT-2KG', name: 'Fresh Atta 2kg', price: 95, stock: 4 },
  ];

  const [cart, setCart] = useState([
    { ...products[0], qty: 2 },
    { ...products[2], qty: 5 },
  ]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const vat = subtotal * 0.05;
  const total = subtotal + vat;

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-72px)] w-full bg-[#F8FAFC] overflow-hidden animate-in fade-in duration-300">
      {/* LEFT - Products */}
      <div className="w-full lg:w-[60%] flex flex-col p-6 overflow-hidden h-1/2 lg:h-full">
        {/* Header & Search */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 shrink-0">
          <div>
            <h1 className="text-[24px] font-semibold text-[#1E293B] tracking-tight">Point of Sale</h1>
            <p className="text-[14px] text-[#64748B] mt-1">Select products or scan barcode</p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
             <div className="relative flex-1 sm:w-[300px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
              />
            </div>
            <button className="flex items-center justify-center p-2.5 bg-white border border-[#E2E8F0] text-[#64748B] rounded-lg hover:bg-[#F8FAFC] transition-colors shadow-sm shrink-0">
              <ScanBarcode size={20} />
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto gap-2 mb-6 pb-2 shrink-0 custom-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-[14px] font-medium transition-colors border ${
                activeCategory === cat 
                  ? 'bg-[#1E293B] text-white border-[#1E293B] shadow-sm' 
                  : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#94A3B8] hover:text-[#1E293B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
            {products.map((p, i) => (
              <div 
                key={i} 
                className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-4 cursor-pointer hover:-translate-y-1 hover:shadow-md hover:border-[#00E5A0] transition-all group relative overflow-hidden flex flex-col h-full"
              >
                <div className="w-full h-28 bg-[#F8FAFC] rounded-lg mb-3 flex items-center justify-center text-[#94A3B8] group-hover:bg-[#00E5A0]/5 transition-colors border border-[#E2E8F0]/50">
                  <ShoppingCart size={32} className="opacity-20 group-hover:text-[#00E5A0] group-hover:opacity-50 transition-all" />
                </div>
                <div className="flex items-start justify-between mb-2">
                  <span className="text-[11px] font-semibold text-[#64748B] tracking-wider">{p.code}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    p.stock > 15 ? 'bg-[#00E5A0]/10 text-[#00E5A0]' :
                    p.stock > 5 ? 'bg-[#F59E0B]/10 text-[#F59E0B]' :
                    'bg-[#EF4444]/10 text-[#EF4444]'
                  }`}>
                    {p.stock} left
                  </span>
                </div>
                <h3 className="text-[14px] font-semibold text-[#1E293B] mt-auto leading-tight group-hover:text-[#00E5A0] transition-colors mb-1 line-clamp-2">{p.name}</h3>
                <p className="text-[18px] font-bold text-[#1E293B]">৳{p.price}</p>
                
                {/* Click animation overlay */}
                <div className="absolute inset-0 bg-[#00E5A0]/5 opacity-0 active:opacity-100 transition-opacity pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT - Cart */}
      <div className="w-full lg:w-[40%] bg-white border-t lg:border-t-0 lg:border-l border-[#E2E8F0] flex flex-col h-1/2 lg:h-full shadow-[-4px_0_24px_rgba(0,0,0,0.02)] z-10">
        
        {/* Header */}
        <div className="p-6 border-b border-[#E2E8F0] flex items-center justify-between shrink-0 bg-white">
          <div className="flex items-center gap-2">
            <ShoppingCart size={20} className="text-[#1E293B]" />
            <span className="text-[16px] font-semibold text-[#1E293B]">Current Order</span>
          </div>
          <span className="bg-[#F8FAFC] px-3 py-1 rounded-lg border border-[#E2E8F0] text-[13px] font-medium text-[#64748B]">#INV-0093</span>
        </div>

        {/* Customer Selector */}
        <div className="p-4 border-b border-[#E2E8F0] shrink-0 bg-[#F8FAFC]">
          <div className="flex items-center gap-3 bg-white border border-[#E2E8F0] rounded-xl px-4 py-3 cursor-pointer hover:border-[#00E5A0] transition-colors shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#64748B]">
              <User size={20} />
            </div>
            <div className="flex-1">
              <p className="text-[12px] text-[#64748B] font-medium mb-0.5">Customer</p>
              <p className="text-[14px] font-semibold text-[#1E293B]">Walk-in Customer</p>
            </div>
            <span className="text-[#0057FF] text-[13px] font-medium hover:underline">Change</span>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-white">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-[#94A3B8]">
              <ShoppingCart size={48} className="mb-4 opacity-20" />
              <p className="text-[15px] font-medium text-[#64748B]">Cart is empty</p>
              <p className="text-[13px] mt-1">Scan or select products to add</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item, i) => (
                <div key={i} className="flex items-center p-3 rounded-xl border border-[#E2E8F0] hover:border-[#94A3B8] transition-colors group bg-white">
                  <div className="flex-1">
                    <p className="text-[14px] font-semibold text-[#1E293B] mb-1">{item.name}</p>
                    <p className="text-[12px] text-[#64748B] font-medium">৳{item.price} / unit</p>
                  </div>
                  
                  <div className="flex items-center gap-3 mx-4">
                    <div className="flex items-center bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] p-1">
                      <button className="w-8 h-8 flex items-center justify-center text-[#64748B] hover:text-[#1E293B] hover:bg-white rounded-md transition-colors shadow-sm">
                        <Minus size={16} />
                      </button>
                      <span className="w-10 text-center text-[14px] font-semibold text-[#1E293B]">{item.qty}</span>
                      <button className="w-8 h-8 flex items-center justify-center text-[#64748B] hover:text-[#1E293B] hover:bg-white rounded-md transition-colors shadow-sm">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="w-24 text-right">
                    <p className="text-[15px] font-bold text-[#1E293B]">৳{item.price * item.qty}</p>
                  </div>
                  
                  <button className="ml-2 p-2 text-[#94A3B8] hover:text-[#EF4444] hover:bg-[#EF4444]/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="p-6 border-t border-[#E2E8F0] bg-[#F8FAFC] shrink-0">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-[14px] text-[#64748B]">
              <span className="font-medium">Subtotal</span>
              <span className="font-semibold text-[#1E293B]">৳{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-[14px] text-[#64748B]">
              <div className="flex items-center gap-3">
                <span className="font-medium">Discount</span>
                <div className="flex bg-white border border-[#E2E8F0] rounded-lg overflow-hidden shadow-sm">
                  <button className="px-3 py-1 bg-[#1E293B] text-white font-bold text-[12px]">৳</button>
                  <button className="px-3 py-1 text-[#64748B] font-bold text-[12px] hover:bg-[#F1F5F9] transition-colors">%</button>
                </div>
              </div>
              <input type="text" placeholder="0.00" className="w-24 text-right bg-white border border-[#E2E8F0] rounded-lg px-3 py-1.5 text-[14px] font-semibold text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] shadow-sm transition-all" />
            </div>
            <div className="flex justify-between text-[14px] text-[#64748B]">
              <span className="font-medium">VAT (5%)</span>
              <span className="font-semibold text-[#1E293B]">৳{vat.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="pt-4 border-t border-[#E2E8F0] flex justify-between items-end mb-6">
            <span className="text-[18px] font-semibold text-[#1E293B]">Total Amount</span>
            <span className="text-[32px] font-bold text-[#00E5A0] leading-none tracking-tight">৳{total.toFixed(2)}</span>
          </div>

          {/* Payment Tabs */}
          <div className="flex gap-2 bg-[#E2E8F0] p-1 rounded-xl mb-6">
            {['Cash', 'Card', 'bKash', 'Due'].map(method => (
              <button
                key={method}
                onClick={() => setActivePayment(method)}
                className={`flex-1 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                  activePayment === method 
                    ? 'bg-white text-[#1E293B] shadow-sm' 
                    : 'text-[#64748B] hover:text-[#1E293B] hover:bg-white/50'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
          
          {activePayment === 'Cash' && (
            <div className="mb-6 flex items-center gap-4">
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] font-bold text-[16px]">৳</span>
                <input 
                  type="text" 
                  placeholder="Amount Received" 
                  defaultValue={total.toFixed(2)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#E2E8F0] rounded-xl text-[16px] font-bold text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] shadow-sm transition-all"
                />
              </div>
              <div className="flex-1 bg-[#00E5A0]/10 border border-[#00E5A0]/20 rounded-xl px-4 py-3 flex items-center justify-between">
                <span className="text-[13px] text-[#00E5A0] font-semibold">Change</span>
                <span className="text-[16px] font-bold text-[#00E5A0]">৳0.00</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 h-12 rounded-xl border-2 border-[#E2E8F0] text-[#64748B] font-semibold text-[15px] flex items-center justify-center gap-2 hover:bg-[#F8FAFC] hover:text-[#1E293B] hover:border-[#94A3B8] transition-all">
              <Printer size={18} /> Print
            </button>
            <button className="flex-[2] h-12 rounded-xl bg-[#00E5A0] text-[#0F172A] font-bold text-[16px] flex items-center justify-center gap-2 shadow-sm hover:bg-[#00c287] transition-colors">
              <CheckCircle2 size={20} /> Pay ৳{total.toFixed(2)}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
