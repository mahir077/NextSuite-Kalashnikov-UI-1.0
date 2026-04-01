import React from 'react';
import { Search, Plus, Filter, MoreHorizontal, Edit, Trash2, User, Phone, Mail, MapPin } from 'lucide-react';

export function Customers() {
  const customers = [
    { id: 1, name: 'রহিম ট্রেডার্স', phone: '01711-223344', email: 'rahim@example.com', address: 'Gulshan, Dhaka', orders: 45, spent: 125000, due: 5000, status: 'Active' },
    { id: 2, name: 'করিম স্টোর', phone: '01822-334455', email: 'karim@example.com', address: 'Banani, Dhaka', orders: 32, spent: 85000, due: 0, status: 'Active' },
    { id: 3, name: 'Mitu Enterprise', phone: '01933-445566', email: 'mitu@example.com', address: 'Mirpur, Dhaka', orders: 18, spent: 42000, due: 12000, status: 'Active' },
    { id: 4, name: 'সালমা ফ্যাশন', phone: '01644-556677', email: 'salma@example.com', address: 'Uttara, Dhaka', orders: 12, spent: 28000, due: 0, status: 'Inactive' },
    { id: 5, name: 'Walk-in Customer', phone: '-', email: '-', address: '-', orders: 156, spent: 450000, due: 0, status: 'Active' },
    { id: 6, name: 'জসিম উদ্দিন', phone: '01555-667788', email: 'jasim@example.com', address: 'Dhanmondi, Dhaka', orders: 8, spent: 15000, due: 2500, status: 'Active' },
    { id: 7, name: 'ফারুক এন্টারপ্রাইজ', phone: '01766-778899', email: 'faruq@example.com', address: 'Motijheel, Dhaka', orders: 25, spent: 68000, due: 0, status: 'Active' },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">Customers</h1>
          <p className="text-[15px] text-[#64748B] mt-1">Manage your customer database and track dues.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-white border border-[#E2E8F0] text-[#1E293B] font-medium text-[14px] shadow-sm hover:bg-[#F8FAFC] transition-colors">
            <Filter size={18} className="text-[#64748B]" /> Filter
          </button>
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#00E5A0] text-[#0F172A] font-semibold text-[14px] shadow-sm hover:bg-[#00c287] transition-colors">
            <Plus size={18} /> Add Customer
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00E5A0]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Customers</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">1,248</h2>
          <p className="text-[13px] text-[#00E5A0] font-medium mt-2">▲ +12 this month</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0057FF]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Active Customers</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">856</h2>
          <p className="text-[13px] text-[#00E5A0] font-medium mt-2">▲ +5% this month</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#EF4444]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Due Amount</p>
          <h2 className="text-[28px] font-bold text-[#EF4444] mt-2 leading-none">৳৪৫,২০০</h2>
          <p className="text-[13px] text-[#64748B] font-medium mt-2">From 42 customers</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F59E0B]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Avg. Customer Value</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">৳১২,৪০০</h2>
          <p className="text-[13px] text-[#00E5A0] font-medium mt-2">▲ +2.4% this month</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-4 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />
          <input 
            type="text" 
            placeholder="Search customers by name, phone, or email..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
          />
        </div>
        <div className="hidden md:flex items-center gap-2 text-[14px] text-[#64748B] font-medium">
          <span>Sort by:</span>
          <select className="bg-white border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-[#1E293B] focus:outline-none focus:border-[#00E5A0] shadow-sm cursor-pointer">
            <option>Recently Added</option>
            <option>Name (A-Z)</option>
            <option>Highest Spent</option>
            <option>Highest Due</option>
          </select>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-4 font-medium w-12">
                  <input type="checkbox" className="rounded border-[#E2E8F0] text-[#00E5A0] focus:ring-[#00E5A0] cursor-pointer" />
                </th>
                <th className="px-6 py-4 font-medium">CUSTOMER DETAILS</th>
                <th className="px-6 py-4 font-medium">CONTACT INFO</th>
                <th className="px-6 py-4 font-medium text-center">ORDERS</th>
                <th className="px-6 py-4 font-medium text-right">TOTAL SPENT (৳)</th>
                <th className="px-6 py-4 font-medium text-right">DUE AMOUNT (৳)</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
                <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {customers.map((customer) => (
                <tr key={customer.id} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-[#E2E8F0] text-[#00E5A0] focus:ring-[#00E5A0] cursor-pointer" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E5A0] to-[#0057FF] flex items-center justify-center text-white font-bold text-[14px] shadow-sm shrink-0">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-[#1E293B] group-hover:text-[#00E5A0] transition-colors cursor-pointer">{customer.name}</p>
                        <p className="text-[12px] text-[#64748B] mt-0.5 flex items-center gap-1">
                          <MapPin size={12} /> {customer.address}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <p className="text-[13px] text-[#1E293B] flex items-center gap-1.5">
                        <Phone size={14} className="text-[#94A3B8]" /> {customer.phone}
                      </p>
                      <p className="text-[13px] text-[#64748B] flex items-center gap-1.5">
                        <Mail size={14} /> {customer.email}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B] text-center">
                    {customer.orders}
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B] text-right">
                    {customer.spent.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`text-[14px] font-bold ${customer.due > 0 ? 'text-[#EF4444]' : 'text-[#1E293B]'}`}>
                      {customer.due.toLocaleString()}
                    </span>
                    {customer.due > 0 && (
                      <button className="block ml-auto mt-1.5 text-[11px] font-semibold text-[#0057FF] hover:underline">Receive Payment</button>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      customer.status === 'Active' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' :
                      'bg-[#F1F5F9] text-[#64748B]'
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-[#64748B] hover:text-[#0057FF] hover:bg-[#0057FF]/10 rounded-lg transition-colors" title="Edit">
                        <Edit size={18} />
                      </button>
                      <button className="p-1.5 text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 rounded-lg transition-colors" title="Delete">
                        <Trash2 size={18} />
                      </button>
                      <button className="p-1.5 text-[#64748B] hover:text-[#1E293B] hover:bg-[#E2E8F0] rounded-lg transition-colors" title="More">
                        <MoreHorizontal size={18} />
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
          <span className="text-[14px] text-[#64748B]">Showing 1 to 7 of 1,248 entries</span>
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
