import React from 'react';
import { Search, Plus, Filter, MoreHorizontal, Edit, Trash2, FileText, Download } from 'lucide-react';

export function PurchaseManagement() {
  const purchases = [
    { id: 1, date: '01 Apr 2026', ref: 'PO-2026-001', supplier: 'Unilever Bangladesh', pStatus: 'Received', payStatus: 'Paid', total: 125000, paid: 125000, due: 0 },
    { id: 2, date: '30 Mar 2026', ref: 'PO-2026-002', supplier: 'Pran RFL Group', pStatus: 'Pending', payStatus: 'Partial', total: 85000, paid: 50000, due: 35000 },
    { id: 3, date: '28 Mar 2026', ref: 'PO-2026-003', supplier: 'Square Consumer', pStatus: 'Received', payStatus: 'Due', total: 42000, paid: 0, due: 42000 },
    { id: 4, date: '25 Mar 2026', ref: 'PO-2026-004', supplier: 'Akij Food & Beverage', pStatus: 'Ordered', payStatus: 'Paid', total: 28000, paid: 28000, due: 0 },
    { id: 5, date: '20 Mar 2026', ref: 'PO-2026-005', supplier: 'Local Supplier A', pStatus: 'Received', payStatus: 'Paid', total: 15000, paid: 15000, due: 0 },
    { id: 6, date: '15 Mar 2026', ref: 'PO-2026-006', supplier: 'Meghna Group', pStatus: 'Received', payStatus: 'Partial', total: 68000, paid: 30000, due: 38000 },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">Purchase Management</h1>
          <p className="text-[15px] text-[#64748B] mt-1">Manage purchase orders, suppliers, and payments.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-white border border-[#E2E8F0] text-[#1E293B] font-semibold text-[14px] shadow-sm hover:bg-[#F8FAFC] transition-colors">
            <Filter size={16} className="text-[#64748B]" /> Filter
          </button>
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#00E5A0] text-[#0F172A] font-semibold text-[14px] shadow-sm hover:bg-[#00c287] transition-colors">
            <Plus size={18} /> New Purchase
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00E5A0]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Purchases</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">৳৩,৬৩,০০০</h2>
          <p className="text-[12px] text-[#00E5A0] font-medium mt-1">This Month</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0057FF]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Paid</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">৳২,৪৮,০০০</h2>
          <p className="text-[12px] text-[#00E5A0] font-medium mt-1">This Month</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#EF4444]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Due</p>
          <h2 className="text-[28px] font-bold text-[#EF4444] mt-2 leading-none">৳১,১৫,০০০</h2>
          <p className="text-[12px] text-[#64748B] font-medium mt-1">To 3 Suppliers</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F59E0B]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Pending Orders</p>
          <h2 className="text-[28px] font-bold text-[#F59E0B] mt-2 leading-none">2</h2>
          <p className="text-[12px] text-[#64748B] font-medium mt-1">Awaiting Delivery</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4 border border-[#E2E8F0] flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />
          <input 
            type="text" 
            placeholder="Search purchases by reference no, supplier..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
          />
        </div>
        <div className="hidden md:flex items-center gap-2 text-[13px] text-[#64748B] font-medium">
          <span>Sort by:</span>
          <select className="bg-white border border-[#E2E8F0] text-[#1E293B] rounded-lg px-3 py-2 focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] shadow-sm">
            <option>Date (Newest First)</option>
            <option>Date (Oldest First)</option>
            <option>Highest Amount</option>
            <option>Highest Due</option>
          </select>
        </div>
      </div>

      {/* Purchases Table */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-4 font-medium w-10">
                  <input type="checkbox" className="rounded border-[#E2E8F0] text-[#00E5A0] focus:ring-[#00E5A0]" />
                </th>
                <th className="px-6 py-4 font-medium">DATE & REF</th>
                <th className="px-6 py-4 font-medium">SUPPLIER</th>
                <th className="px-6 py-4 font-medium">PURCHASE STATUS</th>
                <th className="px-6 py-4 font-medium">PAYMENT STATUS</th>
                <th className="px-6 py-4 font-medium text-right">GRAND TOTAL (৳)</th>
                <th className="px-6 py-4 font-medium text-right">PAID (৳)</th>
                <th className="px-6 py-4 font-medium text-right">DUE (৳)</th>
                <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {purchases.map((purchase) => (
                <tr key={purchase.id} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-[#E2E8F0] text-[#00E5A0] focus:ring-[#00E5A0]" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-center text-[#64748B] shrink-0">
                        <FileText size={18} />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-[#1E293B] group-hover:text-[#00E5A0] transition-colors cursor-pointer">{purchase.ref}</p>
                        <p className="text-[12px] text-[#64748B] mt-0.5">{purchase.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[14px] font-semibold text-[#1E293B]">{purchase.supplier}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      purchase.pStatus === 'Received' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' :
                      purchase.pStatus === 'Pending' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' :
                      'bg-[#0057FF]/10 text-[#0057FF]'
                    }`}>
                      {purchase.pStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      purchase.payStatus === 'Paid' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' :
                      purchase.payStatus === 'Partial' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' :
                      'bg-[#EF4444]/10 text-[#EF4444]'
                    }`}>
                      {purchase.payStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B] text-right">
                    {purchase.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-[14px] text-[#64748B] text-right">
                    {purchase.paid.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`text-[14px] font-bold ${purchase.due > 0 ? 'text-[#EF4444]' : 'text-[#1E293B]'}`}>
                      {purchase.due.toLocaleString()}
                    </span>
                    {purchase.due > 0 && (
                      <button className="block ml-auto mt-1.5 text-[11px] font-semibold text-[#0057FF] hover:underline">Add Payment</button>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-[#64748B] hover:text-[#0057FF] hover:bg-[#0057FF]/10 rounded-lg transition-colors" title="View/Edit">
                        <Edit size={18} />
                      </button>
                      <button className="p-1.5 text-[#64748B] hover:text-[#1E293B] hover:bg-[#E2E8F0] rounded-lg transition-colors" title="Download PDF">
                        <Download size={18} />
                      </button>
                      <button className="p-1.5 text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 rounded-lg transition-colors" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
          <span className="text-[13px] text-[#64748B]">Showing 1 to 6 of 124 entries</span>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[13px] font-medium text-[#64748B] hover:text-[#1E293B] hover:border-[#00E5A0] hover:ring-1 hover:ring-[#00E5A0] transition-all disabled:opacity-50 shadow-sm">Previous</button>
            <button className="px-3 py-1.5 rounded-lg bg-[#00E5A0] text-[#0F172A] text-[13px] font-bold shadow-sm">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[13px] font-medium text-[#64748B] hover:text-[#1E293B] hover:border-[#00E5A0] hover:ring-1 hover:ring-[#00E5A0] transition-all shadow-sm">2</button>
            <button className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[13px] font-medium text-[#64748B] hover:text-[#1E293B] hover:border-[#00E5A0] hover:ring-1 hover:ring-[#00E5A0] transition-all shadow-sm">3</button>
            <span className="px-2 text-[#64748B]">...</span>
            <button className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[13px] font-medium text-[#64748B] hover:text-[#1E293B] hover:border-[#00E5A0] hover:ring-1 hover:ring-[#00E5A0] transition-all shadow-sm">Next</button>
          </div>
        </div>
      </div>

    </div>
  );
}
