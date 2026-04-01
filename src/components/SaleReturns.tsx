import React, { useState } from 'react';
import { Search, ArrowLeftRight, FileText, Calendar, Filter, MoreVertical } from 'lucide-react';

const returnsData = [
  { id: 'RET-2024-001', invoice: 'INV-2024-1042', customer: 'Rahim Uddin', date: '2024-03-15', amount: '৳ 1,250', status: 'Completed', items: 2 },
  { id: 'RET-2024-002', invoice: 'INV-2024-1038', customer: 'Karim Store', date: '2024-03-14', amount: '৳ 450', status: 'Pending', items: 1 },
  { id: 'RET-2024-003', invoice: 'INV-2024-1021', customer: 'Walk-in Customer', date: '2024-03-12', amount: '৳ 890', status: 'Completed', items: 3 },
];

export function SaleReturns() {
  const [activeTab, setActiveTab] = useState('new');

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">Sale Returns</h1>
          <p className="text-[15px] text-[#64748B] mt-1">Process customer returns and view return history</p>
        </div>
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-sm overflow-hidden">
        <div className="flex border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <button
            onClick={() => setActiveTab('new')}
            className={`px-6 py-4 text-[14px] font-medium transition-colors relative ${
              activeTab === 'new' ? 'text-[#00E5A0] bg-white' : 'text-[#64748B] hover:text-[#1E293B] hover:bg-white/50'
            }`}
          >
            Process Return
            {activeTab === 'new' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00E5A0]"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-6 py-4 text-[14px] font-medium transition-colors relative ${
              activeTab === 'history' ? 'text-[#00E5A0] bg-white' : 'text-[#64748B] hover:text-[#1E293B] hover:bg-white/50'
            }`}
          >
            Return History
            {activeTab === 'history' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00E5A0]"></div>
            )}
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'new' ? (
            <div className="max-w-2xl mx-auto text-center py-16">
              <div className="w-20 h-20 bg-[#F1F5F9] text-[#94A3B8] rounded-full flex items-center justify-center mx-auto mb-6 border border-[#E2E8F0]">
                <ArrowLeftRight className="w-10 h-10" />
              </div>
              <h3 className="text-[20px] font-semibold text-[#1E293B] mb-2">Find Invoice to Return</h3>
              <p className="text-[14px] text-[#64748B] mb-8">Enter the invoice number or scan the barcode to initiate a return.</p>
              
              <div className="flex max-w-md mx-auto relative shadow-sm rounded-lg">
                <Search className="w-5 h-5 text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. INV-2024-1042"
                  className="w-full pl-12 pr-4 py-3.5 bg-white border border-[#E2E8F0] rounded-l-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8]"
                />
                <button className="px-8 py-3.5 bg-[#00E5A0] text-[#0F172A] font-semibold text-[14px] rounded-r-lg hover:bg-[#00c287] transition-colors border border-l-0 border-[#00E5A0]">
                  Search
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div className="relative w-72">
                  <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search returns..."
                    className="w-full pl-9 pr-4 py-2.5 text-[14px] text-[#1E293B] bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium text-[#1E293B] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] transition-colors shadow-sm">
                  <Filter className="w-4 h-4 text-[#64748B]" />
                  Filter
                </button>
              </div>

              <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
                    <tr>
                      <th className="px-6 py-4 font-medium">RETURN ID</th>
                      <th className="px-6 py-4 font-medium">ORIGINAL INVOICE</th>
                      <th className="px-6 py-4 font-medium">CUSTOMER</th>
                      <th className="px-6 py-4 font-medium">DATE</th>
                      <th className="px-6 py-4 font-medium">ITEMS</th>
                      <th className="px-6 py-4 font-medium">REFUND AMOUNT</th>
                      <th className="px-6 py-4 font-medium">STATUS</th>
                      <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {returnsData.map((ret) => (
                      <tr key={ret.id} className="hover:bg-[#F8FAFC] transition-colors group">
                        <td className="px-6 py-4 font-semibold text-[#1E293B] text-[14px]">{ret.id}</td>
                        <td className="px-6 py-4 text-[#0057FF] text-[14px] font-medium hover:underline cursor-pointer">{ret.invoice}</td>
                        <td className="px-6 py-4 text-[#1E293B] text-[14px]">{ret.customer}</td>
                        <td className="px-6 py-4 text-[#64748B] text-[14px]">{ret.date}</td>
                        <td className="px-6 py-4 text-[#1E293B] text-[14px]">{ret.items}</td>
                        <td className="px-6 py-4 font-semibold text-[#1E293B] text-[14px]">{ret.amount}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                            ret.status === 'Completed' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' : 'bg-[#F59E0B]/10 text-[#F59E0B]'
                          }`}>
                            {ret.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-1.5 text-[#64748B] hover:text-[#1E293B] rounded-lg hover:bg-[#E2E8F0] transition-colors opacity-0 group-hover:opacity-100">
                            <MoreVertical className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
