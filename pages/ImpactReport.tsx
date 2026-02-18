
import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area 
} from 'recharts';
import { Leaf, DollarSign, TreePine, Award, Globe, Users, Filter, Download } from 'lucide-react';
import { IMPACT_DATA } from '../data/sanctuaries';

const ImpactReport: React.FC = () => {
  const [selectedState, setSelectedState] = useState('All');
  const [isDownloading, setIsDownloading] = useState(false);

  const filteredData = selectedState === 'All' 
    ? IMPACT_DATA 
    : IMPACT_DATA.filter(d => d.state === selectedState);

  const statesList = ['All', ...IMPACT_DATA.map(d => d.state)];

  const handleDownloadPDF = () => {
    setIsDownloading(true);
    // Simulate generation delay
    setTimeout(() => {
      const dataStr = `Wildlife Eco Network - Impact Report 2024\n\nGenerated for: ${selectedState}\n\n` + 
        filteredData.map(d => `${d.state}: Forest Cover ${d.forestCover} sq km, Ranger Fund ₹${d.rangerFund} Cr`).join('\n');
      
      const blob = new Blob([dataStr], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Impact_Report_${selectedState}_2024.txt`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsDownloading(false);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Leaf size={32} />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Ecological Impact Report 2024</h1>
        <p className="text-gray-600 leading-relaxed">
          Tracking conservation efforts, ranger funding, and biodiversity growth across India's sanctuary networks. 
          Data sourced from official MoEFCC annual reports.
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { label: 'Total Ranger Fund', val: '₹2,490 Cr', icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Carbon Sequestered', val: '7.8M Tonnes', icon: Globe, color: 'bg-blue-50 text-blue-600' },
          { label: 'Wildlife Density Growth', val: '+12.5%', icon: TreePine, color: 'bg-green-50 text-green-600' }
        ].map((stat, i) => (
          <div key={i} className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm flex items-center space-x-6">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.color}`}>
              <stat.icon size={28} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{stat.val}</div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* State Fund Chart */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900">Forest Ranger Fund Allocation</h3>
            <p className="text-sm text-gray-500">Distribution of funds for patrolling and equipment (in Crores INR)</p>
          </div>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={IMPACT_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="state" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="rangerFund" fill="#2d6a4f" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Forest Cover Chart */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900">Forest Canopy Cover</h3>
            <p className="text-sm text-gray-500">Protected area square kilometers per state</p>
          </div>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={IMPACT_DATA}>
                <defs>
                  <linearGradient id="colorForest" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#74c69d" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#74c69d" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="state" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="forestCover" stroke="#1b4332" strokeWidth={3} fillOpacity={1} fill="url(#colorForest)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Table with State Filter */}
      <section className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm">
        <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">State-wise Breakdown</h3>
            <p className="text-gray-500">Detailed ecological metrics for sanctuary operations.</p>
          </div>
          <div className="flex items-center space-x-4 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <select 
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm appearance-none cursor-pointer"
              >
                {statesList.map(s => <option key={s} value={s}>{s === 'All' ? 'Filter by State' : s}</option>)}
              </select>
            </div>
            <button 
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="hidden md:flex items-center space-x-2 bg-green-700 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-green-800 transition-colors disabled:opacity-50"
            >
              <Download size={16} />
              <span>{isDownloading ? 'Generating...' : 'Download Report'}</span>
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-400 uppercase text-[10px] font-bold tracking-widest">
              <tr>
                <th className="px-8 py-4">State</th>
                <th className="px-8 py-4">Forest Cover (sq.km)</th>
                <th className="px-8 py-4">Ranger Fund (Cr)</th>
                <th className="px-8 py-4">Wild. Density Index</th>
                <th className="px-8 py-4">Eco-Efficiency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredData.map((row, i) => (
                <tr key={i} className="hover:bg-green-50/30 transition-colors">
                  <td className="px-8 py-6 font-bold text-gray-900">{row.state}</td>
                  <td className="px-8 py-6 text-gray-600">{row.forestCover.toLocaleString()}</td>
                  <td className="px-8 py-6">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                      ₹{row.rangerFund} Cr
                    </span>
                  </td>
                  <td className="px-8 py-6 font-medium text-gray-900">{row.wildlifeDensity}/10</td>
                  <td className="px-8 py-6">
                    <div className="w-full bg-gray-100 rounded-full h-2 max-w-[100px]">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${(row.forestCover / 80000) * 100}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredData.length === 0 && (
            <div className="p-20 text-center text-gray-500 italic">No data matching your filters.</div>
          )}
        </div>
      </section>

      {/* Sustainable Community Section */}
      <section className="bg-green-900 rounded-[3rem] p-12 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-800 rounded-full -mr-32 -mt-32 opacity-20" />
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Community-Based Tourism</h2>
            <p className="text-green-100/70 mb-8 leading-relaxed">
              We empower local tribes and forest communities by integrating them into the tourism value chain. 
              Our "Sustainable Preferred" tag is awarded to stays that employ at least 60% of their staff from nearby villages.
            </p>
            <div className="flex space-x-6">
              <div className="flex items-center space-x-2">
                <Users className="text-green-400" />
                <span className="font-bold">12k+ Jobs Created</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="text-green-400" />
                <span className="font-bold">Eco-Cert Verified</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1544919982-b61976f0ba43?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-xl" alt="Community" />
            <img src="https://images.unsplash.com/photo-1506863530036-1efeddceb993?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-xl mt-8" alt="Tours" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ImpactReport;
