import React, { useState } from 'react';
import { Settings as SettingsIcon, Building, FileText, Users, Shield, Save } from 'lucide-react';

export function Settings() {
  const [activeTab, setActiveTab] = useState('company');

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">Settings</h1>
          <p className="text-[15px] text-[#64748B] mt-1">Configure your store preferences and system settings</p>
        </div>
        <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#00E5A0] text-[#0F172A] font-semibold text-[14px] shadow-sm hover:bg-[#00c287] transition-colors">
          <Save size={18} />
          Save Changes
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-1">
          <button
            onClick={() => setActiveTab('company')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-[14px] font-medium rounded-xl transition-colors ${
              activeTab === 'company' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1E293B]'
            }`}
          >
            <Building size={18} />
            Company Profile
          </button>
          <button
            onClick={() => setActiveTab('invoice')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-[14px] font-medium rounded-xl transition-colors ${
              activeTab === 'invoice' ? 'bg-[#0057FF]/10 text-[#0057FF]' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1E293B]'
            }`}
          >
            <FileText size={18} />
            Invoice Settings
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-[14px] font-medium rounded-xl transition-colors ${
              activeTab === 'users' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1E293B]'
            }`}
          >
            <Users size={18} />
            User Preferences
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-[14px] font-medium rounded-xl transition-colors ${
              activeTab === 'security' ? 'bg-[#EF4444]/10 text-[#EF4444]' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1E293B]'
            }`}
          >
            <Shield size={18} />
            Security
          </button>
        </div>

        {/* Settings Content */}
        <div className="flex-1 bg-white border border-[#E2E8F0] rounded-xl shadow-sm p-8">
          {activeTab === 'company' && (
            <div className="space-y-8 max-w-2xl animate-in fade-in duration-300">
              <div>
                <h2 className="text-[18px] font-bold text-[#1E293B] mb-6">Company Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">Company Name</label>
                    <input type="text" defaultValue="NextSuite Retail" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] text-[14px] text-[#1E293B]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">Phone Number</label>
                    <input type="text" defaultValue="01711-000000" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] text-[14px] text-[#1E293B]" />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[13px] font-medium text-[#1E293B]">Email Address</label>
                    <input type="email" defaultValue="contact@nextsuite.com" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] text-[14px] text-[#1E293B]" />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[13px] font-medium text-[#1E293B]">Address</label>
                    <textarea rows={3} defaultValue="123 Business Avenue, Dhaka, Bangladesh" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] text-[14px] text-[#1E293B]"></textarea>
                  </div>
                </div>
              </div>
              
              <div className="pt-8 border-t border-[#E2E8F0]">
                <h2 className="text-[18px] font-bold text-[#1E293B] mb-6">Currency & Localization</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">Default Currency</label>
                    <select className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] text-[14px] text-[#1E293B]">
                      <option value="BDT">Bangladeshi Taka (৳)</option>
                      <option value="USD">US Dollar ($)</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">Timezone</label>
                    <select className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] text-[14px] text-[#1E293B]">
                      <option value="Asia/Dhaka">Asia/Dhaka (GMT+6)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'invoice' && (
            <div className="space-y-8 max-w-2xl animate-in fade-in duration-300">
              <div>
                <h2 className="text-[18px] font-bold text-[#1E293B] mb-6">Invoice Configuration</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">Invoice Prefix</label>
                    <input type="text" defaultValue="INV-" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0057FF] focus:border-[#0057FF] text-[14px] text-[#1E293B]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">Next Invoice Number</label>
                    <input type="number" defaultValue="1045" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0057FF] focus:border-[#0057FF] text-[14px] text-[#1E293B]" />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-[13px] font-medium text-[#1E293B]">Invoice Footer Text</label>
                    <textarea rows={2} defaultValue="Thank you for your business! Goods once sold cannot be returned without receipt." className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0057FF] focus:border-[#0057FF] text-[14px] text-[#1E293B]"></textarea>
                  </div>
                </div>
              </div>
              
              <div className="pt-8 border-t border-[#E2E8F0]">
                <h2 className="text-[18px] font-bold text-[#1E293B] mb-6">Tax Settings</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">Default VAT (%)</label>
                    <input type="number" defaultValue="5" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0057FF] focus:border-[#0057FF] text-[14px] text-[#1E293B]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">Tax Name</label>
                    <input type="text" defaultValue="VAT" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0057FF] focus:border-[#0057FF] text-[14px] text-[#1E293B]" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-8 max-w-2xl animate-in fade-in duration-300">
              <div>
                <h2 className="text-[18px] font-bold text-[#1E293B] mb-2">User Preferences</h2>
                <p className="text-[14px] text-[#64748B] mb-6">Manage your personal account settings.</p>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center justify-between p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl">
                    <div>
                      <p className="font-semibold text-[#1E293B] text-[14px]">Email Notifications</p>
                      <p className="text-[13px] text-[#64748B] mt-0.5">Receive daily sales summaries</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-[#E2E8F0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl">
                    <div>
                      <p className="font-semibold text-[#1E293B] text-[14px]">Low Stock Alerts</p>
                      <p className="text-[13px] text-[#64748B] mt-0.5">Get notified when items run low</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-[#E2E8F0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-8 max-w-2xl animate-in fade-in duration-300">
              <div>
                <h2 className="text-[18px] font-bold text-[#1E293B] mb-6">Security Settings</h2>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">Current Password</label>
                    <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#EF4444] focus:border-[#EF4444] text-[14px] text-[#1E293B] placeholder:text-[#94A3B8]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#EF4444] focus:border-[#EF4444] text-[14px] text-[#1E293B] placeholder:text-[#94A3B8]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[#1E293B]">Confirm New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#EF4444] focus:border-[#EF4444] text-[14px] text-[#1E293B] placeholder:text-[#94A3B8]" />
                  </div>
                  <button className="px-4 py-2.5 bg-[#EF4444] text-white text-[14px] font-semibold rounded-lg hover:bg-[#dc2626] transition-colors mt-2 shadow-sm">
                    Update Password
                  </button>
                </div>
              </div>
              
              <div className="pt-8 border-t border-[#E2E8F0]">
                <h2 className="text-[18px] font-bold text-[#1E293B] mb-6">Two-Factor Authentication</h2>
                <div className="flex items-center justify-between p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl">
                  <div>
                    <p className="font-semibold text-[#1E293B] text-[14px]">Enable 2FA</p>
                    <p className="text-[13px] text-[#64748B] mt-0.5">Add an extra layer of security to your account</p>
                  </div>
                  <button className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] text-[14px] font-medium rounded-lg hover:bg-[#F8FAFC] transition-colors shadow-sm">
                    Setup
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
