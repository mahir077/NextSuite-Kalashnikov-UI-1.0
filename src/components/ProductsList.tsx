import React from 'react';
import { Search, Plus, Filter, MoreHorizontal, Edit, Trash2, Image as ImageIcon } from 'lucide-react';

export function ProductsList() {
  const products = [
    { id: 1, name: 'Lux Soap 75g', category: 'Toiletries', sku: 'LUX-075', price: 35, cost: 28, stock: 145, maxStock: 200, status: 'Active' },
    { id: 2, name: 'Ariel Detergent 1kg', category: 'Cleaning', sku: 'ARL-1KG', price: 185, cost: 150, stock: 62, maxStock: 100, status: 'Active' },
    { id: 3, name: 'Coca-Cola 250ml', category: 'Beverages', sku: 'CCL-250', price: 25, cost: 20, stock: 230, maxStock: 300, status: 'Active' },
    { id: 4, name: 'Dove Shampoo 175ml', category: 'Toiletries', sku: 'DVS-175', price: 220, cost: 180, stock: 8, maxStock: 50, status: 'Low Stock' },
    { id: 5, name: 'Panadol Extra 10pcs', category: 'Medicine', sku: 'PND-010', price: 45, cost: 38, stock: 5, maxStock: 100, status: 'Low Stock' },
    { id: 6, name: 'Fair & Lovely 50g', category: 'Cosmetics', sku: 'FNL-050', price: 135, cost: 110, stock: 3, maxStock: 50, status: 'Critical' },
    { id: 7, name: 'Dettol Soap 75g', category: 'Toiletries', sku: 'DTL-075', price: 55, cost: 45, stock: 6, maxStock: 100, status: 'Low Stock' },
    { id: 8, name: 'Pran Mango Juice 1L', category: 'Beverages', sku: 'PMJ-1LT', price: 65, cost: 52, stock: 42, maxStock: 100, status: 'Active' },
    { id: 9, name: 'Radhuni Turmeric 100g', category: 'Spices', sku: 'RDH-100', price: 45, cost: 35, stock: 78, maxStock: 150, status: 'Active' },
    { id: 10, name: 'Nestle Nido 400g', category: 'Dairy', sku: 'NID-400', price: 350, cost: 310, stock: 25, maxStock: 50, status: 'Active' },
  ];

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">Products</h1>
          <p className="text-[15px] text-[#64748B] mt-1">Manage your inventory and product catalog.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-white border border-[#E2E8F0] text-[#1E293B] font-medium text-[14px] shadow-sm hover:bg-[#F8FAFC] transition-colors">
            <Filter size={18} className="text-[#64748B]" /> Filter
          </button>
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#00E5A0] text-[#0F172A] font-semibold text-[14px] shadow-sm hover:bg-[#00c287] transition-colors">
            <Plus size={18} /> Add Product
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-4 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />
          <input 
            type="text" 
            placeholder="Search products by name, SKU, or category..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
          />
        </div>
        <div className="hidden md:flex items-center gap-2 text-[14px] text-[#64748B] font-medium">
          <span>Sort by:</span>
          <select className="bg-white border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-[#1E293B] focus:outline-none focus:border-[#00E5A0] shadow-sm cursor-pointer">
            <option>Recently Added</option>
            <option>Name (A-Z)</option>
            <option>Price (High to Low)</option>
            <option>Stock (Low to High)</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#F8FAFC] text-[#64748B] text-[12px] uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-4 font-medium w-12">
                  <input type="checkbox" className="rounded border-[#E2E8F0] text-[#00E5A0] focus:ring-[#00E5A0] cursor-pointer" />
                </th>
                <th className="px-6 py-4 font-medium">PRODUCT INFO</th>
                <th className="px-6 py-4 font-medium">CATEGORY</th>
                <th className="px-6 py-4 font-medium text-right">PRICE (৳)</th>
                <th className="px-6 py-4 font-medium text-right">COST (৳)</th>
                <th className="px-6 py-4 font-medium w-48">STOCK</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
                <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-[#E2E8F0] text-[#00E5A0] focus:ring-[#00E5A0] cursor-pointer" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center text-[#94A3B8] shrink-0">
                        <ImageIcon size={18} />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-[#1E293B] group-hover:text-[#00E5A0] transition-colors cursor-pointer">{product.name}</p>
                        <p className="text-[12px] text-[#64748B] font-mono mt-0.5">{product.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#F1F5F9] border border-[#E2E8F0] text-[12px] font-medium text-[#475569]">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[14px] font-semibold text-[#1E293B] text-right">
                    {product.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-[14px] text-[#64748B] text-right">
                    {product.cost.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[14px] font-semibold text-[#1E293B]">{product.stock}</span>
                      <span className="text-[12px] text-[#64748B]">/ {product.maxStock}</span>
                    </div>
                    <div className="w-full bg-[#E2E8F0] h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500" 
                        style={{ 
                          width: `${Math.max(5, (product.stock / product.maxStock) * 100)}%`,
                          backgroundColor: product.stock > 15 ? '#00E5A0' : product.stock > 5 ? '#F59E0B' : '#EF4444'
                        }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      product.status === 'Active' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' :
                      product.status === 'Low Stock' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' :
                      'bg-[#EF4444]/10 text-[#EF4444]'
                    }`}>
                      {product.status}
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
                      <button className="p-1.5 text-[#94A3B8] hover:text-[#1E293B] hover:bg-[#E2E8F0] rounded-lg transition-colors" title="More">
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
          <span className="text-[14px] text-[#64748B]">Showing 1 to 10 of 45 entries</span>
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
