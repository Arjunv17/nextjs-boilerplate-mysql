'use client';

import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Menu, X, Home, Users, Settings, Bell, Search, ChevronDown, TrendingUp, DollarSign, ShoppingCart, Activity } from 'lucide-react';
import LogoutButton from "@/components/LogoutButton";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const chartData = [
    { name: 'Jan', revenue: 4000, users: 2400 },
    { name: 'Feb', revenue: 3000, users: 1398 },
    { name: 'Mar', revenue: 9800, users: 9800 },
    { name: 'Apr', revenue: 2780, users: 3908 },
    { name: 'May', revenue: 1890, users: 4800 },
    { name: 'Jun', revenue: 5390, users: 3800 },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white shadow-lg transition-all duration-300`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className={`font-bold text-xl text-gray-900 ${!sidebarOpen && 'hidden'}`}>Tenant Panel</h2>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-gray-100">
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <nav className="mt-8">
          <a href="#" className="flex items-center px-6 py-3 text-gray-800 hover:bg-indigo-50 hover:text-indigo-600 font-medium">
            <Home size={20} />
            <span className={`ml-4 ${!sidebarOpen && 'hidden'}`}>Tenant Dashboard</span>
          </a>
          <a href="#" className="flex items-center px-6 py-3 text-gray-800 hover:bg-indigo-50 hover:text-indigo-600 font-medium">
            <Users size={20} />
            <span className={`ml-4 ${!sidebarOpen && 'hidden'}`}>Users</span>
          </a>
          <a href="#" className="flex items-center px-6 py-3 text-gray-800 hover:bg-indigo-50 hover:text-indigo-600 font-medium">
            <ShoppingCart size={20} />
            <span className={`ml-4 ${!sidebarOpen && 'hidden'}`}>Orders</span>
          </a>
          <a href="#" className="flex items-center px-6 py-3 text-gray-800 hover:bg-indigo-50 hover:text-indigo-600 font-medium">
            <Settings size={20} />
            <span className={`ml-4 ${!sidebarOpen && 'hidden'}`}>Settings</span>
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="flex items-center justify-between px-8 py-4">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-500" size={20} />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 placeholder-gray-500"
                />
              </div>

              <LogoutButton />
              <button className="relative p-2 rounded-lg hover:bg-gray-100">
                <Bell size={20} className="text-gray-700" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center space-x-3">
                <img src="https://via.placeholder.com/40" alt="User" className="w-10 h-10 rounded-full" />
                <span className="font-semibold text-gray-900">John Doe</span>
                <ChevronDown size={16} className="text-gray-600" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">$45,231</p>
                  <p className="text-sm font-medium text-green-600 mt-2 flex items-center">
                    <TrendingUp size={16} className="mr-1" /> +12.5%
                  </p>
                </div>
                <DollarSign size={40} className="text-indigo-600" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Users</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">8,549</p>
                  <p className="text-sm font-medium text-green-600 mt-2 flex items-center">
                    <TrendingUp size={16} className="mr-1" /> +8.2%
                  </p>
                </div>
                <Users size={40} className="text-green-600" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">1,423</p>
                  <p className="text-sm font-medium text-red-600 mt-2 flex items-center">
                    <TrendingUp size={16} className="mr-1 rotate-180" /> -3.1%
                  </p>
                </div>
                <ShoppingCart size={40} className="text-orange-600" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">3.24%</p>
                  <p className="text-sm font-medium text-green-600 mt-2 flex items-center">
                    <TrendingUp size={16} className="mr-1" /> +5.4%
                  </p>
                </div>
                <Activity size={40} className="text-purple-600" />
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue & Users Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  labelStyle={{ color: '#111827', fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1' }} />
                <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activity Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
            </div>
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Action</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium">Alice Johnson</td>
                  <td className="px-6 py-4 text-gray-800">Created new order #1234</td>
                  <td className="px-6 py-4 text-sm text-gray-600">2 hours ago</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium">Bob Smith</td>
                  <td className="px-6 py-4 text-gray-800">Updated profile</td>
                  <td className="px-6 py-4 text-sm text-gray-600">4 hours ago</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium">Carol White</td>
                  <td className="px-6 py-4 text-gray-800">Added new product</td>
                  <td className="px-6 py-4 text-sm text-gray-600">6 hours ago</td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}