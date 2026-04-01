import React from 'react';
import { 
  DollarSign, ShoppingCart, Users, Package, 
  ArrowUpRight, ArrowDownRight, ScanBarcode, Plus, MoreHorizontal,
  CreditCard, CornerDownLeft
} from 'lucide-react';

export function Dashboard() {
  const stats = [
    { 
      title: "Today's Sales", 
      value: '৳ 45,231', 
      trend: '+12.5%', 
      isUp: true, 
    },
    { 
      title: 'Transactions', 
      value: '142', 
      trend: '+5.2%', 
      isUp: true, 
    },
    { 
      title: 'Avg. Order Value', 
      value: '৳ 318', 
      trend: '-1.4%', 
      isUp: false, 
    },
    { 
      title: 'Active Customers', 
      value: '89', 
      trend: '+18.1%', 
      isUp: true, 
    },
  ];

  const recentTransactions = [
    { id: '#TRX-0992', customer: 'Rahim Uddin', amount: '৳ 1,250', status: 'Completed', time: '10:42 AM' },
    { id: '#TRX-0991', customer: 'Walk-in Customer', amount: '৳ 450', status: 'Completed', time: '10:15 AM' },
    { id: '#TRX-0990', customer: 'Sadia Islam', amount: '৳ 3,100', status: 'Pending', time: '09:55 AM' },
    { id: '#TRX-0989', customer: 'Walk-in Customer', amount: '৳ 120', status: 'Completed', time: '09:30 AM' },
    { id: '#TRX-0988', customer: 'Karim Store', amount: '৳ 12,500', status: 'Completed', time: '09:15 AM' },
  ];

  const quickActions = [
    { icon: ShoppingCart, label: 'Point of Sale' },
    { icon: Package, label: 'Add Item' },
    { icon: Users, label: 'Add Customer' },
    { icon: CornerDownLeft, label: 'Refund' },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">Overview</h1>
          <p className="text-[15px] text-[#64748B] mt-1">Here's what's happening at your store today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center justify-center gap-2 h-10 px-4 bg-white border border-[#E2E8F0] text-[#1E293B] text-[14px] font-medium rounded-lg hover:bg-[#F8FAFC] transition-colors shadow-sm">
            <ScanBarcode size={18} className="text-[#64748B]" />
            Scan Barcode
          </button>
          <button className="flex items-center justify-center gap-2 h-10 px-4 bg-[#00E5A0] text-[#0F172A] text-[14px] font-semibold rounded-lg hover:bg-[#00c287] transition-colors shadow-sm">
            <Plus size={18} />
            New Sale
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${stat.isUp ? 'bg-[#00E5A0]' : 'bg-[#EF4444]'}`}></div>
            <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider mb-2">{stat.title}</p>
            <h2 className="text-[32px] font-bold text-[#1E293B] leading-none tracking-tight mb-4">{stat.value}</h2>
            <div className="flex items-center gap-2 text-[13px]">
              <span className={`flex items-center gap-1 font-medium ${stat.isUp ? 'text-[#00E5A0]' : 'text-[#EF4444]'}`}>
                {stat.isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {stat.trend}
              </span>
              <span className="text-[#94A3B8]">vs yesterday</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#E2E8F0] shadow-sm flex flex-col overflow-hidden">
          <div className="p-6 border-b border-[#E2E8F0] flex items-center justify-between bg-white">
            <h3 className="font-semibold text-[#1E293B] text-[16px]">Recent Transactions</h3>
            <button className="text-[14px] text-[#0057FF] font-medium hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-6 py-4 font-medium">TRANSACTION ID</th>
                  <th className="px-6 py-4 font-medium">CUSTOMER</th>
                  <th className="px-6 py-4 font-medium">AMOUNT</th>
                  <th className="px-6 py-4 font-medium">STATUS</th>
                  <th className="px-6 py-4 font-medium">TIME</th>
                  <th className="px-6 py-4 font-medium text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {recentTransactions.map((trx, i) => (
                  <tr key={i} className="hover:bg-[#F8FAFC] transition-colors group">
                    <td className="px-6 py-4">
                      <span className="text-[14px] font-semibold text-[#1E293B] group-hover:text-[#00E5A0] transition-colors cursor-pointer">{trx.id}</span>
                    </td>
                    <td className="px-6 py-4 text-[14px] text-[#64748B]">{trx.customer}</td>
                    <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B]">{trx.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                        trx.status === 'Completed' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' :
                        'bg-[#F59E0B]/10 text-[#F59E0B]'
                      }`}>
                        {trx.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[14px] text-[#64748B]">{trx.time}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-1.5 text-[#94A3B8] hover:text-[#1E293B] rounded-lg hover:bg-[#E2E8F0] transition-colors opacity-0 group-hover:opacity-100">
                        <MoreHorizontal size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm p-6 flex flex-col">
          <h3 className="font-semibold text-[#1E293B] text-[16px] mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4 flex-1">
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <button key={i} className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl border border-[#E2E8F0] hover:border-[#00E5A0] hover:bg-[#F8FAFC] transition-all group shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-[#F8FAFC] flex items-center justify-center group-hover:bg-[#00E5A0]/10 transition-colors">
                    <Icon size={20} className="text-[#64748B] group-hover:text-[#00E5A0] transition-colors" />
                  </div>
                  <span className="text-[14px] font-medium text-[#1E293B]">{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
