import React, { useState } from 'react';
import { Search, Filter, AlertTriangle, ArrowDownUp, Package, RefreshCw } from 'lucide-react';

const inventoryData = [
  { id: 'PRD-001', name: 'Radhuni Halim Mix', category: 'Grocery', stock: 145, unit: 'pcs', status: 'In Stock', value: '৳ 12,325' },
  { id: 'PRD-002', name: 'Pran Frooto Mango', category: 'Beverage', stock: 12, unit: 'btl', status: 'Low Stock', value: '৳ 420' },
  { id: 'PRD-003', name: 'Fresh Soyabean Oil 5L', category: 'Grocery', stock: 0, unit: 'btl', status: 'Out of Stock', value: '৳ 0' },
  { id: 'PRD-004', name: 'Lux Soap Pink', category: 'Toiletries', stock: 85, unit: 'pcs', status: 'In Stock', value: '৳ 3,825' },
  { id: 'PRD-005', name: 'Ispahani Mirzapore Tea', category: 'Grocery', stock: 5, unit: 'pkt', status: 'Low Stock', value: '৳ 950' },
];

export function Inventory() {
  const [activeTab, setActiveTab] = useState('stock');

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">Inventory & Stock</h1>
          <p className="text-[15px] text-[#64748B] mt-1">Monitor stock levels and manage adjustments</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#E2E8F0] text-[#1E293B] text-[14px] font-medium rounded-lg hover:bg-[#F8FAFC] transition-colors shadow-sm">
            <RefreshCw className="w-4 h-4 text-[#64748B]" />
            Sync Stock
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-[#00E5A0] text-[#0F172A] text-[14px] font-semibold rounded-lg hover:bg-[#00c287] transition-colors shadow-sm">
            <ArrowDownUp className="w-4 h-4" />
            Stock Adjustment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-sm flex items-center gap-5 relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00E5A0]"></div>
          <div className="w-12 h-12 bg-[#F1F5F9] text-[#64748B] rounded-xl flex items-center justify-center group-hover:bg-[#00E5A0]/10 group-hover:text-[#00E5A0] transition-colors">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Items</p>
            <p className="text-[28px] font-bold text-[#1E293B] mt-1 leading-none">1,245</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-sm flex items-center gap-5 relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F59E0B]"></div>
          <div className="w-12 h-12 bg-[#F1F5F9] text-[#64748B] rounded-xl flex items-center justify-center group-hover:bg-[#F59E0B]/10 group-hover:text-[#F59E0B] transition-colors">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Low Stock</p>
            <p className="text-[28px] font-bold text-[#1E293B] mt-1 leading-none">18</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-sm flex items-center gap-5 relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#EF4444]"></div>
          <div className="w-12 h-12 bg-[#F1F5F9] text-[#64748B] rounded-xl flex items-center justify-center group-hover:bg-[#EF4444]/10 group-hover:text-[#EF4444] transition-colors">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Out of Stock</p>
            <p className="text-[28px] font-bold text-[#1E293B] mt-1 leading-none">5</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-[#E2E8F0] shadow-sm flex items-center gap-5 relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0057FF]"></div>
          <div className="w-12 h-12 bg-[#F1F5F9] text-[#64748B] rounded-xl flex items-center justify-center group-hover:bg-[#0057FF]/10 group-hover:text-[#0057FF] transition-colors">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Stock Value</p>
            <p className="text-[28px] font-bold text-[#1E293B] mt-1 leading-none">৳ 1.2M</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-sm overflow-hidden">
        <div className="flex border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <button
            onClick={() => setActiveTab('stock')}
            className={`px-6 py-4 text-[14px] font-medium transition-colors relative ${
              activeTab === 'stock' ? 'text-[#00E5A0] bg-white' : 'text-[#64748B] hover:text-[#1E293B] hover:bg-white/50'
            }`}
          >
            Current Stock
            {activeTab === 'stock' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00E5A0]"></div>}
          </button>
          <button
            onClick={() => setActiveTab('low')}
            className={`px-6 py-4 text-[14px] font-medium transition-colors relative ${
              activeTab === 'low' ? 'text-[#F59E0B] bg-white' : 'text-[#64748B] hover:text-[#1E293B] hover:bg-white/50'
            }`}
          >
            Low Stock Alerts
            {activeTab === 'low' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F59E0B]"></div>}
          </button>
          <button
            onClick={() => setActiveTab('adjustments')}
            className={`px-6 py-4 text-[14px] font-medium transition-colors relative ${
              activeTab === 'adjustments' ? 'text-[#0057FF] bg-white' : 'text-[#64748B] hover:text-[#1E293B] hover:bg-white/50'
            }`}
          >
            Adjustment History
            {activeTab === 'adjustments' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0057FF]"></div>}
          </button>
        </div>

        <div className="p-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-center gap-4 bg-white">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-9 pr-4 py-2.5 text-[14px] bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium text-[#1E293B] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] transition-colors w-full sm:w-auto justify-center shadow-sm">
            <Filter className="w-4 h-4 text-[#64748B]" />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[12px] uppercase tracking-wider text-[#64748B]">
                <th className="px-6 py-4 font-medium">PRODUCT DETAILS</th>
                <th className="px-6 py-4 font-medium">CATEGORY</th>
                <th className="px-6 py-4 font-medium">CURRENT STOCK</th>
                <th className="px-6 py-4 font-medium">STOCK VALUE</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
                <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="text-[14px]">
              {inventoryData.map((item) => (
                <tr key={item.id} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-[#1E293B]">{item.name}</p>
                      <p className="text-[12px] text-[#64748B] font-mono mt-0.5">{item.id}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#64748B]">{item.category}</td>
                  <td className="px-6 py-4 font-bold text-[#1E293B]">
                    {item.stock} <span className="text-[12px] font-normal text-[#64748B]">{item.unit}</span>
                  </td>
                  <td className="px-6 py-4 text-[#1E293B] font-medium">{item.value}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      item.status === 'In Stock' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' :
                      item.status === 'Low Stock' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' :
                      'bg-[#EF4444]/10 text-[#EF4444]'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#0057FF] hover:text-[#0057FF]/80 text-[14px] font-medium transition-colors">
                      Adjust
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
