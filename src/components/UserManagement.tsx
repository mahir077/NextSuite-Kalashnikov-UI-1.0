import React, { useState } from 'react';
import { Search, Plus, Filter, MoreVertical, Shield, Mail, Phone, UserCheck, UserX, Edit, Trash2, MoreHorizontal } from 'lucide-react';

const usersData = [
  { id: 'USR-001', name: 'Admin User', role: 'Super Admin', email: 'admin@nextsuite.com', phone: '01711-000000', status: 'Active', lastLogin: '2024-03-15 10:30 AM' },
  { id: 'USR-002', name: 'Kamal Hossain', role: 'Manager', email: 'kamal@nextsuite.com', phone: '01811-111111', status: 'Active', lastLogin: '2024-03-15 09:15 AM' },
  { id: 'USR-003', name: 'Rahim Uddin', role: 'Cashier', email: 'rahim@nextsuite.com', phone: '01911-222222', status: 'Active', lastLogin: '2024-03-15 08:45 AM' },
  { id: 'USR-004', name: 'Jamal Store', role: 'Cashier', email: 'jamal@nextsuite.com', phone: '01611-333333', status: 'Inactive', lastLogin: '2024-03-10 05:20 PM' },
];

export function UserManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-300 bg-white min-h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1E293B] tracking-tight">User Management</h1>
          <p className="text-[15px] text-[#64748B] mt-1">Manage staff roles, permissions, and access</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#00E5A0] text-[#0F172A] font-semibold text-[14px] shadow-sm hover:bg-[#00c287] transition-colors"
        >
          <Plus size={18} />
          Add New User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00E5A0]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Total Users</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">12</h2>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0057FF]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Active Users</p>
          <h2 className="text-[28px] font-bold text-[#1E293B] mt-2 leading-none">10</h2>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#E2E8F0] relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#EF4444]"></div>
          <p className="text-[13px] font-medium text-[#64748B] uppercase tracking-wider">Inactive Users</p>
          <h2 className="text-[28px] font-bold text-[#EF4444] mt-2 leading-none">2</h2>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] overflow-hidden">
        <div className="p-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search users..."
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
                <th className="px-6 py-4 font-medium">USER DETAILS</th>
                <th className="px-6 py-4 font-medium">ROLE</th>
                <th className="px-6 py-4 font-medium">CONTACT INFO</th>
                <th className="px-6 py-4 font-medium">LAST LOGIN</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
                <th className="px-6 py-4 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {usersData.map((user) => (
                <tr key={user.id} className="hover:bg-[#F8FAFC] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E5A0] to-[#0057FF] flex items-center justify-center text-white font-bold text-[14px] shadow-sm shrink-0">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-[#1E293B] group-hover:text-[#00E5A0] transition-colors cursor-pointer">{user.name}</p>
                        <p className="text-[12px] text-[#64748B] mt-0.5">{user.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      user.role === 'Super Admin' ? 'bg-[#EF4444]/10 text-[#EF4444]' :
                      user.role === 'Manager' ? 'bg-[#0057FF]/10 text-[#0057FF]' :
                      'bg-[#00E5A0]/10 text-[#00E5A0]'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <p className="text-[13px] text-[#1E293B] flex items-center gap-1.5">
                        <Mail size={14} className="text-[#94A3B8]" /> {user.email}
                      </p>
                      <p className="text-[13px] text-[#64748B] flex items-center gap-1.5">
                        <Phone size={14} /> {user.phone}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[14px] text-[#64748B]">{user.lastLogin}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      user.status === 'Active' ? 'bg-[#00E5A0]/10 text-[#00E5A0]' : 'bg-[#F1F5F9] text-[#64748B]'
                    }`}>
                      {user.status}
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

      {/* Add User Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
              <h2 className="text-[20px] font-bold text-[#1E293B]">Add New User</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="text-[#64748B] hover:text-[#1E293B] transition-colors">
                &times;
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[#1E293B] mb-1.5">Full Name</label>
                <input type="text" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] text-[14px] text-[#1E293B] placeholder:text-[#94A3B8]" placeholder="e.g. Karim Hossain" />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#1E293B] mb-1.5">Email Address</label>
                <input type="email" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] text-[14px] text-[#1E293B] placeholder:text-[#94A3B8]" placeholder="e.g. karim@example.com" />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#1E293B] mb-1.5">Role</label>
                <select className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] text-[14px] text-[#1E293B]">
                  <option>Cashier</option>
                  <option>Manager</option>
                  <option>Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#1E293B] mb-1.5">Password</label>
                <input type="password" className="w-full px-4 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00E5A0] focus:border-[#00E5A0] text-[14px] text-[#1E293B] placeholder:text-[#94A3B8]" placeholder="••••••••" />
              </div>
            </div>
            <div className="p-6 border-t border-[#E2E8F0] flex justify-end gap-3 bg-[#F8FAFC]">
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 text-[14px] font-medium text-[#64748B] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] hover:text-[#1E293B] transition-colors shadow-sm"
              >
                Cancel
              </button>
              <button className="px-4 py-2 text-[14px] font-semibold text-[#0F172A] bg-[#00E5A0] rounded-lg hover:bg-[#00c287] transition-colors shadow-sm">
                Create User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
