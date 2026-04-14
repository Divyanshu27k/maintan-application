import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Server, Laptop, Key, Plus, Search } from 'lucide-react';

const mockAssets = [
  { id: 'AST-001', type: 'Laptop', model: 'MacBook Pro 16"', assignedTo: 'John Doe', cost: 2499, status: 'Active' },
  { id: 'AST-002', type: 'Server', model: 'AWS EC2 t3.xlarge', assignedTo: 'Infrastructure', cost: 120, status: 'Active' },
  { id: 'AST-003', type: 'License', model: 'IntelliJ Ultimate', assignedTo: 'Jane Smith', cost: 150, status: 'Expired' },
];

const costData = [
  { name: 'Jan', Laptops: 4000, Servers: 2400, Licenses: 2400 },
  { name: 'Feb', Laptops: 3000, Servers: 1398, Licenses: 2210 },
  { name: 'Mar', Laptops: 2000, Servers: 9800, Licenses: 2290 },
  { name: 'Apr', Laptops: 2780, Servers: 3908, Licenses: 2000 },
  { name: 'May', Laptops: 1890, Servers: 4800, Licenses: 2181 },
  { name: 'Jun', Laptops: 2390, Servers: 3800, Licenses: 2500 },
];

const AssetModule = () => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'analytics'>('inventory');
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="flex flex-col h-full bg-slate-900 border-t border-slate-800 text-slate-200">
      {/* Tabs */}
      <div className="flex px-4 pt-2 space-x-1 border-b border-slate-800">
        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-4 py-2 font-medium rounded-t-lg transition-colors ${
            activeTab === 'inventory' ? 'bg-slate-800 text-white border-t border-l border-r border-slate-700' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Inventory
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2 font-medium rounded-t-lg transition-colors ${
            activeTab === 'analytics' ? 'bg-slate-800 text-white border-t border-l border-r border-slate-700' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Cost Analytics
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 custom-scrollbar bg-slate-800/50">
        {activeTab === 'inventory' ? (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Search assets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-sm rounded-lg pl-9 pr-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
                <Plus size={16} className="mr-2" /> Add Asset
              </button>
            </div>

            <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-400 uppercase bg-slate-800/50 border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-3">ID</th>
                    <th className="px-6 py-3">Type</th>
                    <th className="px-6 py-3">Model</th>
                    <th className="px-6 py-3">Assigned To</th>
                    <th className="px-6 py-3">Cost ($)</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockAssets.map((asset) => (
                    <tr key={asset.id} className="border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-white">{asset.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          {asset.type === 'Laptop' ? <Laptop size={14} className="mr-2 text-blue-400" /> : 
                           asset.type === 'Server' ? <Server size={14} className="mr-2 text-green-400" /> :
                           <Key size={14} className="mr-2 text-yellow-400" />}
                          {asset.type}
                        </div>
                      </td>
                      <td className="px-6 py-4">{asset.model}</td>
                      <td className="px-6 py-4">{asset.assignedTo}</td>
                      <td className="px-6 py-4 font-mono">${asset.cost}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          asset.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {asset.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-4">Monthly Spending Across Organization</h3>
            <div className="flex-1 bg-slate-900 p-4 rounded-xl border border-slate-800">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={costData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                  <Legend />
                  <Bar dataKey="Laptops" stackId="a" fill="#3b82f6" />
                  <Bar dataKey="Servers" stackId="a" fill="#10b981" />
                  <Bar dataKey="Licenses" stackId="a" fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssetModule;
