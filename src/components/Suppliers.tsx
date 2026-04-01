import React, { useState } from 'react';
import { Search, Plus, Filter, MoreVertical, Phone, Mail, MapPin, Truck, Edit, Trash2, MoreHorizontal } from 'lucide-react';

const suppliersData = [
  { id: 'SUP-001', name: 'Rahim Traders', contact: 'Abdul Rahim', phone: '01711-223344', email: 'rahim@example.com', address: 'Motijheel, Dhaka', totalPurchases: '৳ 450,000', due: '৳ 25,000', status: 'Active' },
  { id: 'SUP-002', name: 'Global Electronics', contact: 'Kamal Hossain', phone: '01811-556677', email: 'kamal@global.com', address: 'Gulshan, Dhaka', totalPurchases: '৳ 1,200,000', due: '৳ 0', status: 'Active' },
  { id: 'SUP-003', name: 'Mayer Doa Store', contact: 'Jamal Uddin', phone: '01911-889900', email: 'jamal@mayerdoa.com', address: 'Chawkbazar, Dhaka', totalPurchases: '৳ 85,000', due: '৳ 5,000', status: 'Inactive' },
];

export function Suppliers() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">Suppliers</h1>
          <p className="text-[15px] text-[#64748B] mt-1">Manage your supplier directory and payables</p>
        </div>
        <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#00E5A0] text-[#0F172A] font-semibold text-[14px] shadow-sm hover:bg-[#00c287] transition-colors">
          <Plus size={18} />
          Add Supplier
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00E5A0]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Suppliers</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">24</h2>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0057FF]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Active Suppliers</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">18</h2>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#EF4444]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Payable</p>
          <h2 className="text-[28px] font-bold text-[#EF4444] mt-2 leading-none">৳ 145,000</h2>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] overflow-hidden">
        <div className="p-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search suppliers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-[14px] text-[#1E293B] bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium text-[#1E293B] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] transition-colors shadow-sm w-full sm:w-auto justify-center">
            <Filter className="w-4 h-4 text-[#64748B]" />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-4 font-medium">SUPPLIER DETAILS</th>
                <th className="px-6 py-4 font-medium">CONTACT INFO</th>
                <th className="px-6 py-4 font-medium text-right">TOTAL PURCHASES</th>
                <th className="px-6 py-4 font-medium text-right">DUE AMOUNT</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
                <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {suppliersData.map((supplier) => (
                <tr key={supplier.id} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E5A0] to-[#0057FF] flex items-center justify-center text-white font-bold text-[14px] shadow-sm shrink-0">
                        {supplier.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-[#1E293B] group-hover:text-[#00E5A0] transition-colors cursor-pointer">{supplier.name}</p>
                        <p className="text-[12px] text-[#64748B] mt-0.5">{supplier.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <p className="text-[13px] text-[#1E293B] flex items-center gap-1.5">
                        <Phone size={14} className="text-[#94A3B8]" /> {supplier.phone}
                      </p>
                      <p className="text-[13px] text-[#64748B] flex items-center gap-1.5">
                        <Mail size={14} /> {supplier.email}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B] text-right">{supplier.totalPurchases}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`text-[14px] font-bold ${supplier.due !== '৳ 0' ? 'text-[#EF4444]' : 'text-[#1E293B]'}`}>
                      {supplier.due}
                    </span>
                    {supplier.due !== '৳ 0' && (
                      <button className="block ml-auto mt-1.5 text-[11px] font-semibold text-[#0057FF] hover:underline">Make Payment</button>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      supplier.status === 'Active' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' : 'bg-[#F1F5F9] text-[#64748B]'
                    }`}>
                      {supplier.status}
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
      </div>
    </div>
  );
}
