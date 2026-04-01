import React from 'react';
import { Download, Filter, Calendar, FileText, TrendingUp, Package, Users, Truck } from 'lucide-react';

const ReportHeader = ({ title, description, icon: Icon, stat, statLabel, colorClass }: any) => (
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${colorClass}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">{title}</h1>
        <p className="text-[15px] text-[#64748B] mt-1">{description}</p>
      </div>
    </div>
    <div className="flex items-center gap-6">
      <div className="text-right hidden sm:block">
        <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">{statLabel}</p>
        <p className="text-[28px] font-bold text-[#1E293B] leading-none mt-1">{stat}</p>
      </div>
      <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#00E5A0] text-[#0F172A] font-semibold text-[14px] shadow-sm hover:bg-[#00c287] transition-colors">
        <Download size={18} />
        Export PDF
      </button>
    </div>
  </div>
);

const ReportControls = () => (
  <div className="p-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-t-xl">
    <div className="flex flex-wrap gap-3 w-full sm:w-auto">
      <button className="flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium text-[#1E293B] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] transition-colors shadow-sm">
        <Calendar className="w-4 h-4 text-[#64748B]" />
        This Month
      </button>
      <button className="flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium text-[#1E293B] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] transition-colors shadow-sm">
        <Filter className="w-4 h-4 text-[#64748B]" />
        More Filters
      </button>
    </div>
  </div>
);

export function SalesReport() {
  const data = [
    { date: '2024-03-15', invoice: 'INV-1042', customer: 'Rahim Uddin', total: '৳ 1,250', discount: '৳ 50', net: '৳ 1,200', status: 'Paid' },
    { date: '2024-03-15', invoice: 'INV-1043', customer: 'Walk-in Customer', total: '৳ 450', discount: '৳ 0', net: '৳ 450', status: 'Paid' },
    { date: '2024-03-14', invoice: 'INV-1044', customer: 'Karim Store', total: '৳ 5,500', discount: '৳ 200', net: '৳ 5,300', status: 'Due' },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto animate-in fade-in duration-300 bg-white min-h-full">
      <ReportHeader 
        title="Sales Report" 
        description="Detailed analytics of your sales performance" 
        icon={TrendingUp} 
        stat="৳ 125,450" 
        statLabel="Total Sales (This Month)"
        colorClass="bg-gradient-to-br from-[#00E5A0] to-[#0057FF] text-white"
      />
      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-sm overflow-hidden">
        <ReportControls />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-4 font-medium">DATE</th>
                <th className="px-6 py-4 font-medium">INVOICE</th>
                <th className="px-6 py-4 font-medium">CUSTOMER</th>
                <th className="px-6 py-4 font-medium text-right">GROSS TOTAL</th>
                <th className="px-6 py-4 font-medium text-right">DISCOUNT</th>
                <th className="px-6 py-4 font-medium text-right">NET SALES</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {data.map((row, i) => (
                <tr key={i} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4 text-[14px] text-[#64748B]">{row.date}</td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#0057FF] cursor-pointer hover:underline">{row.invoice}</td>
                  <td className="px-6 py-4 text-[14px] font-medium text-[#1E293B]">{row.customer}</td>
                  <td className="px-6 py-4 text-[14px] text-[#1E293B] text-right">{row.total}</td>
                  <td className="px-6 py-4 text-[14px] text-[#EF4444] text-right">{row.discount}</td>
                  <td className="px-6 py-4 text-[14px] font-bold text-[#1E293B] text-right">{row.net}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      row.status === 'Paid' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' : 'bg-[#F59E0B]/10 text-[#F59E0B]'
                    }`}>
                      {row.status}
                    </span>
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

export function StockReport() {
  const data = [
    { item: 'Radhuni Halim Mix', category: 'Grocery', inStock: 145, unitValue: '৳ 85', totalValue: '৳ 12,325', status: 'Healthy' },
    { item: 'Pran Frooto Mango', category: 'Beverage', inStock: 12, unitValue: '৳ 35', totalValue: '৳ 420', status: 'Low' },
    { item: 'Lux Soap Pink', category: 'Toiletries', inStock: 85, unitValue: '৳ 45', totalValue: '৳ 3,825', status: 'Healthy' },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto animate-in fade-in duration-300 bg-white min-h-full">
      <ReportHeader 
        title="Stock Report" 
        description="Current inventory valuation and status" 
        icon={Package} 
        stat="৳ 1.2M" 
        statLabel="Total Inventory Value"
        colorClass="bg-[#0057FF]/10 text-[#0057FF]"
      />
      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-sm overflow-hidden">
        <ReportControls />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-4 font-medium">ITEM NAME</th>
                <th className="px-6 py-4 font-medium">CATEGORY</th>
                <th className="px-6 py-4 font-medium text-right">IN STOCK</th>
                <th className="px-6 py-4 font-medium text-right">UNIT VALUE</th>
                <th className="px-6 py-4 font-medium text-right">TOTAL VALUE</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {data.map((row, i) => (
                <tr key={i} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B]">{row.item}</td>
                  <td className="px-6 py-4 text-[14px] text-[#64748B]">{row.category}</td>
                  <td className="px-6 py-4 text-[14px] font-bold text-[#1E293B] text-right">{row.inStock}</td>
                  <td className="px-6 py-4 text-[14px] text-[#64748B] text-right">{row.unitValue}</td>
                  <td className="px-6 py-4 text-[14px] font-bold text-[#1E293B] text-right">{row.totalValue}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      row.status === 'Healthy' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' : 'bg-[#EF4444]/10 text-[#EF4444]'
                    }`}>
                      {row.status}
                    </span>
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

export function CustomerDueReport() {
  const data = [
    { customer: 'Karim Store', phone: '01711-000000', lastPurchase: '2024-03-14', totalDue: '৳ 12,500', status: 'Overdue' },
    { customer: 'Rahim Uddin', phone: '01811-111111', lastPurchase: '2024-03-10', totalDue: '৳ 4,200', status: 'Pending' },
    { customer: 'Mayer Doa Pharmacy', phone: '01911-222222', lastPurchase: '2024-03-01', totalDue: '৳ 25,000', status: 'Critical' },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto animate-in fade-in duration-300 bg-white min-h-full">
      <ReportHeader 
        title="Customer Due Report" 
        description="Track outstanding customer payments" 
        icon={Users} 
        stat="৳ 41,700" 
        statLabel="Total Outstanding Due"
        colorClass="bg-[#F59E0B]/10 text-[#F59E0B]"
      />
      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-sm overflow-hidden">
        <ReportControls />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-4 font-medium">CUSTOMER NAME</th>
                <th className="px-6 py-4 font-medium">PHONE</th>
                <th className="px-6 py-4 font-medium">LAST PURCHASE</th>
                <th className="px-6 py-4 font-medium text-right">TOTAL DUE</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
                <th className="px-6 py-4 font-medium text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {data.map((row, i) => (
                <tr key={i} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B]">{row.customer}</td>
                  <td className="px-6 py-4 text-[14px] text-[#64748B]">{row.phone}</td>
                  <td className="px-6 py-4 text-[14px] text-[#64748B]">{row.lastPurchase}</td>
                  <td className="px-6 py-4 text-[14px] font-bold text-[#EF4444] text-right">{row.totalDue}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      row.status === 'Pending' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' : 'bg-[#EF4444]/10 text-[#EF4444]'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#0057FF] hover:underline text-[13px] font-semibold transition-colors">
                      Send Reminder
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

export function SupplierPayableReport() {
  const data = [
    { supplier: 'Global Electronics', contact: '01811-556677', lastPayment: '2024-03-05', totalPayable: '৳ 145,000', status: 'Pending' },
    { supplier: 'Rahim Traders', contact: '01711-223344', lastPayment: '2024-02-28', totalPayable: '৳ 25,000', status: 'Overdue' },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto animate-in fade-in duration-300 bg-white min-h-full">
      <ReportHeader 
        title="Supplier Payable Report" 
        description="Track outstanding supplier payments" 
        icon={Truck} 
        stat="৳ 170,000" 
        statLabel="Total Payable"
        colorClass="bg-[#EF4444]/10 text-[#EF4444]"
      />
      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-sm overflow-hidden">
        <ReportControls />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-4 font-medium">SUPPLIER NAME</th>
                <th className="px-6 py-4 font-medium">CONTACT</th>
                <th className="px-6 py-4 font-medium">LAST PAYMENT</th>
                <th className="px-6 py-4 font-medium text-right">TOTAL PAYABLE</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
                <th className="px-6 py-4 font-medium text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {data.map((row, i) => (
                <tr key={i} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B]">{row.supplier}</td>
                  <td className="px-6 py-4 text-[14px] text-[#64748B]">{row.contact}</td>
                  <td className="px-6 py-4 text-[14px] text-[#64748B]">{row.lastPayment}</td>
                  <td className="px-6 py-4 text-[14px] font-bold text-[#EF4444] text-right">{row.totalPayable}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      row.status === 'Pending' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' : 'bg-[#EF4444]/10 text-[#EF4444]'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#00E5A0] hover:underline text-[13px] font-semibold transition-colors">
                      Make Payment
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
