import React from 'react';
import { Search, Plus, Filter, MoreHorizontal, Edit, Trash2, FileText, Download, Printer } from 'lucide-react';

export function SalesList() {
  const sales = [
    { id: 1, date: '01 Apr 2026', time: '10:42 AM', invoice: 'INV-2026-0992', customer: 'রহিম ট্রেডার্স', payStatus: 'Paid', total: 15000, paid: 15000, due: 0, method: 'Cash' },
    { id: 2, date: '01 Apr 2026', time: '10:15 AM', invoice: 'INV-2026-0991', customer: 'Walk-in Customer', payStatus: 'Paid', total: 450, paid: 450, due: 0, method: 'bKash' },
    { id: 3, date: '01 Apr 2026', time: '09:55 AM', invoice: 'INV-2026-0990', customer: 'করিম স্টোর', payStatus: 'Partial', total: 8500, paid: 5000, due: 3500, method: 'Cash' },
    { id: 4, date: '30 Mar 2026', time: '04:30 PM', invoice: 'INV-2026-0989', customer: 'Mitu Enterprise', payStatus: 'Paid', total: 22000, paid: 22000, due: 0, method: 'Card' },
    { id: 5, date: '30 Mar 2026', time: '02:15 PM', invoice: 'INV-2026-0988', customer: 'সালমা ফ্যাশন', payStatus: 'Due', total: 5000, paid: 0, due: 5000, method: 'Due' },
    { id: 6, date: '29 Mar 2026', time: '11:20 AM', invoice: 'INV-2026-0987', customer: 'Walk-in Customer', payStatus: 'Paid', total: 120, paid: 120, due: 0, method: 'Cash' },
    { id: 7, date: '29 Mar 2026', time: '09:10 AM', invoice: 'INV-2026-0986', customer: 'রহিম ট্রেডার্স', payStatus: 'Paid', total: 12300, paid: 12300, due: 0, method: 'Cash' },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">Sales List</h1>
          <p className="text-[15px] text-[#64748B] mt-1">View and manage all your sales invoices.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-white border border-[#E2E8F0] text-[#1E293B] font-medium text-[14px] shadow-sm hover:bg-[#F8FAFC] transition-colors">
            <Filter size={18} className="text-[#64748B]" /> Filter
          </button>
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#00E5A0] text-[#0F172A] font-semibold text-[14px] shadow-sm hover:bg-[#00c287] transition-colors">
            <Plus size={18} /> New Sale
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00E5A0]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Sales</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">৳৪,৮৫,২০০</h2>
          <p className="text-[13px] text-[#00E5A0] font-medium mt-2">This Month</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0057FF]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Received</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">৳৪,৪০,০০০</h2>
          <p className="text-[13px] text-[#0057FF] font-medium mt-2">This Month</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#EF4444]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Due</p>
          <h2 className="text-[28px] font-bold text-[#EF4444] mt-2 leading-none">৳৪৫,২০০</h2>
          <p className="text-[13px] text-[#64748B] font-medium mt-2">From 42 Invoices</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F59E0B]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Invoices</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">342</h2>
          <p className="text-[13px] text-[#00E5A0] font-medium mt-2">▲ +12% this month</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-4 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />
          <input 
            type="text" 
            placeholder="Search sales by invoice no, customer name..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
          />
        </div>
        <div className="hidden md:flex items-center gap-2 text-[14px] text-[#64748B] font-medium">
          <span>Sort by:</span>
          <select className="bg-white border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-[#1E293B] focus:outline-none focus:border-[#00E5A0] shadow-sm cursor-pointer">
            <option>Date (Newest First)</option>
            <option>Date (Oldest First)</option>
            <option>Highest Amount</option>
            <option>Highest Due</option>
          </select>
        </div>
      </div>

      {/* Sales Table */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-4 font-medium w-12">
                  <input type="checkbox" className="rounded border-[#E2E8F0] text-[#00E5A0] focus:ring-[#00E5A0] cursor-pointer" />
                </th>
                <th className="px-6 py-4 font-medium">DATE & INVOICE</th>
                <th className="px-6 py-4 font-medium">CUSTOMER</th>
                <th className="px-6 py-4 font-medium">PAYMENT STATUS</th>
                <th className="px-6 py-4 font-medium text-right">GRAND TOTAL (৳)</th>
                <th className="px-6 py-4 font-medium text-right">PAID (৳)</th>
                <th className="px-6 py-4 font-medium text-right">DUE (৳)</th>
                <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {sales.map((sale) => (
                <tr key={sale.id} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-[#E2E8F0] text-[#00E5A0] focus:ring-[#00E5A0] cursor-pointer" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center text-[#94A3B8] shrink-0">
                        <FileText size={18} />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-[#1E293B] group-hover:text-[#00E5A0] transition-colors cursor-pointer">{sale.invoice}</p>
                        <p className="text-[12px] text-[#64748B] mt-0.5">{sale.date} · {sale.time}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[14px] font-semibold text-[#1E293B]">{sale.customer}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-start gap-1.5">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                        sale.payStatus === 'Paid' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' :
                        sale.payStatus === 'Partial' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' :
                        'bg-[#EF4444]/10 text-[#EF4444]'
                      }`}>
                        {sale.payStatus}
                      </span>
                      <span className="text-[11px] text-[#64748B] font-semibold uppercase tracking-wider">{sale.method}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B] text-right">
                    {sale.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-[14px] text-[#64748B] text-right">
                    {sale.paid.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`text-[14px] font-bold ${sale.due > 0 ? 'text-[#EF4444]' : 'text-[#1E293B]'}`}>
                      {sale.due.toLocaleString()}
                    </span>
                    {sale.due > 0 && (
                      <button className="block ml-auto mt-1.5 text-[11px] font-semibold text-[#0057FF] hover:underline">Receive Payment</button>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-[#64748B] hover:text-[#0057FF] hover:bg-[#0057FF]/10 rounded-lg transition-colors" title="Print">
                        <Printer size={18} />
                      </button>
                      <button className="p-1.5 text-[#64748B] hover:text-[#1E293B] hover:bg-[#E2E8F0] rounded-lg transition-colors" title="Download PDF">
                        <Download size={18} />
                      </button>
                      <button className="p-1.5 text-[#64748B] hover:text-[#0057FF] hover:bg-[#0057FF]/10 rounded-lg transition-colors" title="Edit">
                        <Edit size={18} />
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
        <div className="px-6 py-4 border-t border-[#E2E8F0] flex items-center justify-between bg-white">
          <span className="text-[14px] text-[#64748B]">Showing 1 to 7 of 342 entries</span>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[14px] font-medium text-[#64748B] hover:text-[#1E293B] hover:bg-[#F8FAFC] transition-colors disabled:opacity-50">Previous</button>
            <button className="px-3 py-1.5 rounded-lg bg-[#00E5A0] text-[#0F172A] text-[14px] font-bold shadow-sm">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[14px] font-medium text-[#64748B] hover:text-[#1E293B] hover:bg-[#F8FAFC] transition-colors">2</button>
            <button className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[14px] font-medium text-[#64748B] hover:text-[#1E293B] hover:bg-[#F8FAFC] transition-colors">3</button>
            <span className="px-2 text-[#94A3B8]">...</span>
            <button className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[14px] font-medium text-[#64748B] hover:text-[#1E293B] hover:bg-[#F8FAFC] transition-colors">Next</button>
          </div>
        </div>
      </div>

    </div>
  );
}
