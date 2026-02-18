
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, SlidersHorizontal, IndianRupee, Timer } from 'lucide-react';
import { SANCTUARIES } from '../data/sanctuaries';

const Explore: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('All States');

  const states = ['All States', ...new Set(SANCTUARIES.map(s => s.state))];

  const filtered = SANCTUARIES.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.state.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState === 'All States' || s.state === selectedState;
    return matchesSearch && matchesState;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex-1 max-w-xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Discover the Wild</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by sanctuary or state..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-gray-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none shadow-sm transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider px-1">Filter by State</label>
            <select 
              className="bg-white border border-gray-200 px-6 py-3 rounded-xl focus:ring-2 focus:ring-green-500 outline-none shadow-sm cursor-pointer"
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
            >
              {states.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>
          <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-200 transition-colors self-end h-[50px]">
            <SlidersHorizontal size={20} />
            <span className="font-semibold">All Filters</span>
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <Link 
              key={item.id} 
              to={`/sanctuary/${item.id}`}
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center space-x-1.5 shadow-sm">
                  <MapPin size={14} className="text-green-600" />
                  <span className="text-xs font-bold text-gray-800 uppercase tracking-tight">{item.state}</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors">{item.name}</h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-6 leading-relaxed">
                  {item.description}
                </p>
                <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                      <IndianRupee size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Entry Fee</div>
                      <div className="text-sm font-bold text-gray-800">₹{item.entryFee.indian} onwards</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                      <Timer size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Best Visit</div>
                      <div className="text-sm font-bold text-gray-800">{item.bestTimeToVisit.split(' to ')[0]}</div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="text-6xl mb-4">🐾</div>
            <h3 className="text-xl font-bold text-gray-900">No sanctuaries found</h3>
            <p className="text-gray-500">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
