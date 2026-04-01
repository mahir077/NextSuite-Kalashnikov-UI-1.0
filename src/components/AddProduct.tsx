import React from 'react';
import { UploadCloud, Save, X, Image as ImageIcon } from 'lucide-react';

export function AddProduct() {
  return (
    <div className="p-8 max-w-[1200px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">Add New Product</h1>
          <p className="text-[15px] text-[#64748B] mt-1">Create a new product in your catalog.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-white border border-[#E2E8F0] text-[#1E293B] font-medium text-[14px] shadow-sm hover:bg-[#F8FAFC] transition-colors">
            <X size={18} className="text-[#64748B]" /> Cancel
          </button>
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#00E5A0] text-[#0F172A] font-semibold text-[14px] shadow-sm hover:bg-[#00c287] transition-colors">
            <Save size={18} /> Save Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Main Form */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Basic Information */}
          <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6">
            <h2 className="text-[16px] font-semibold text-[#1E293B] mb-6">Basic Information</h2>
            <div className="space-y-5">
              <div>
                <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Product Name <span className="text-[#EF4444]">*</span></label>
                <input 
                  type="text" 
                  placeholder="e.g. Lux Soap 75g" 
                  className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Category <span className="text-[#EF4444]">*</span></label>
                  <select className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all shadow-sm cursor-pointer">
                    <option value="">Select Category</option>
                    <option value="toiletries">Toiletries</option>
                    <option value="cleaning">Cleaning</option>
                    <option value="beverages">Beverages</option>
                    <option value="grocery">Grocery</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Brand</label>
                  <select className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all shadow-sm cursor-pointer">
                    <option value="">Select Brand</option>
                    <option value="unilever">Unilever</option>
                    <option value="pran">Pran</option>
                    <option value="square">Square</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[14px] font-medium text-[#1E293B] mb-2">SKU (Stock Keeping Unit)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. LUX-075" 
                    className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Barcode (UPC/EAN)</label>
                  <input 
                    type="text" 
                    placeholder="Scan or enter barcode" 
                    className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm font-mono"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Description</label>
                <textarea 
                  rows={4}
                  placeholder="Enter product description..." 
                  className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm resize-none"
                ></textarea>
              </div>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6">
            <h2 className="text-[16px] font-semibold text-[#1E293B] mb-6">Pricing & Inventory</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <div className="space-y-5">
                <div>
                  <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Purchase Cost (৳) <span className="text-[#EF4444]">*</span></label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] font-medium">৳</span>
                    <input 
                      type="number" 
                      placeholder="0.00" 
                      className="w-full pl-8 pr-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] font-semibold focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Selling Price (৳) <span className="text-[#EF4444]">*</span></label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] font-medium">৳</span>
                    <input 
                      type="number" 
                      placeholder="0.00" 
                      className="w-full pl-8 pr-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] font-semibold focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Tax / VAT (%)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      placeholder="0" 
                      className="w-full pl-4 pr-8 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] font-medium">%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Initial Stock</label>
                  <input 
                    type="number" 
                    placeholder="0" 
                    className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Low Stock Alert Quantity</label>
                  <input 
                    type="number" 
                    placeholder="5" 
                    className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all placeholder:text-[#94A3B8] shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Unit Type</label>
                  <select className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all shadow-sm cursor-pointer">
                    <option value="pcs">Pieces (pcs)</option>
                    <option value="kg">Kilogram (kg)</option>
                    <option value="ltr">Liter (L)</option>
                    <option value="box">Box</option>
                  </select>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column - Image & Status */}
        <div className="space-y-8">
          
          {/* Product Image */}
          <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6">
            <h2 className="text-[16px] font-semibold text-[#1E293B] mb-6">Product Image</h2>
            <div className="border-2 border-dashed border-[#E2E8F0] rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-[#F8FAFC] hover:border-[#00E5A0] transition-colors cursor-pointer group">
              <div className="w-12 h-12 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#64748B] mb-4 group-hover:text-[#00E5A0] group-hover:bg-[#00E5A0]/10 transition-colors">
                <UploadCloud size={24} />
              </div>
              <p className="text-[14px] font-medium text-[#1E293B] mb-1">Click to upload image</p>
              <p className="text-[12px] text-[#64748B]">SVG, PNG, JPG or GIF (max. 2MB)</p>
            </div>
          </div>

          {/* Status & Visibility */}
          <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6">
            <h2 className="text-[16px] font-semibold text-[#1E293B] mb-6">Status & Visibility</h2>
            <div className="space-y-5">
              <div>
                <label className="block text-[14px] font-medium text-[#1E293B] mb-2">Product Status</label>
                <select className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg text-[14px] text-[#1E293B] focus:outline-none focus:border-[#00E5A0] focus:ring-1 focus:ring-[#00E5A0] transition-all shadow-sm cursor-pointer">
                  <option value="active">Active (Visible in POS)</option>
                  <option value="draft">Draft (Hidden)</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              
              <div className="flex items-center gap-3 pt-2">
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 border-[#F1F5F9] appearance-none cursor-pointer transition-transform duration-200 ease-in-out checked:translate-x-5 checked:border-[#00E5A0]" defaultChecked />
                  <label htmlFor="toggle" className="toggle-label block overflow-hidden h-5 rounded-full bg-[#E2E8F0] cursor-pointer transition-colors duration-200 ease-in-out peer-checked:bg-[#00E5A0]"></label>
                </div>
                <label htmlFor="toggle" className="text-[14px] font-medium text-[#1E293B] cursor-pointer">Allow out of stock selling</label>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
