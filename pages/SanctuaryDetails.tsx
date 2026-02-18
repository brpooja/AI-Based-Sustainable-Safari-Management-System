
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, MapPin, Clock, Calendar, Globe, Leaf, Info, 
  Sparkles, Coffee, Hotel, ExternalLink, IndianRupee, Map as MapIcon,
  Compass, ChevronDown, X
} from 'lucide-react';
import { SANCTUARIES } from '../data/sanctuaries';
import { generateItinerary, getSustainabilityTip } from '../services/geminiService';

const SanctuaryDetails: React.FC = () => {
  const { id } = useParams();
  const sanctuary = SANCTUARIES.find(s => s.id === id);
  const [itinerary, setItinerary] = useState<string | null>(null);
  const [ecoTip, setEcoTip] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  
  // AI Params
  const [days, setDays] = useState(2);
  const [budget, setBudget] = useState('Mid');
  const [preference, setPreference] = useState('Wildlife & Safari');

  useEffect(() => {
    if (sanctuary) {
      window.scrollTo(0, 0);
      fetchEcoTip();
    }
  }, [sanctuary]);

  const fetchEcoTip = async () => {
    if (sanctuary) {
      const tip = await getSustainabilityTip(sanctuary.state);
      setEcoTip(tip);
    }
  };

  const handleGenerateAI = async () => {
    if (!sanctuary) return;
    setIsLoading(true);
    setShowAIModal(false);
    const data = await generateItinerary(sanctuary.name, days, budget, preference);
    setItinerary(data);
    setIsLoading(false);
  };

  const getGoogleMapsUrl = (name: string) => {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + " " + (sanctuary?.name || ""))}`;
  };

  if (!sanctuary) return <div className="p-20 text-center">Sanctuary not found</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <div className="relative h-[60vh]">
        <img src={sanctuary.imageUrl} className="w-full h-full object-cover" alt={sanctuary.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        <div className="absolute top-8 left-8">
          <Link to="/explore" className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/30 transition-all flex items-center space-x-2">
            <ArrowLeft size={24} />
          </Link>
        </div>
        <div className="absolute bottom-12 left-0 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center space-x-2 text-green-300 font-bold uppercase tracking-widest text-sm mb-2">
                  <MapPin size={16} />
                  <span>{sanctuary.state}, India</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{sanctuary.name}</h1>
                <p className="text-gray-200 text-lg max-w-2xl leading-relaxed">{sanctuary.description}</p>
              </div>
              <div className="flex flex-col space-y-3">
                <Link to={`/book/${sanctuary.id}`} className="bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-700 transition-all shadow-xl text-center">
                  Book Your Visit
                </Link>
                <a href={sanctuary.officialWebsite} target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-3 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-white/20">
                  <Globe size={18} />
                  <span>Official Website</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-16">
            
            {/* Quick Info Grid */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Clock, label: 'Timings', val: sanctuary.timings },
                { icon: Calendar, label: 'Best Visit', val: sanctuary.bestTimeToVisit },
                { icon: Leaf, label: 'Eco-Status', val: 'Sustainable Preferred' },
                { icon: Info, label: 'Type', val: 'National Park' }
              ].map((item, i) => (
                <div key={i} className="p-5 bg-green-50 rounded-2xl border border-green-100">
                  <item.icon className="text-green-700 mb-3" size={24} />
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{item.label}</div>
                  <div className="text-sm font-bold text-green-900">{item.val}</div>
                </div>
              ))}
            </section>

            {/* Nearby Activities Section */}
            <section>
              <div className="flex items-center space-x-2 mb-8">
                <Compass className="text-green-700" size={28} />
                <h2 className="text-3xl font-bold text-gray-900">Recommended Nearby Trips</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {sanctuary.nearbyActivities.map((activity, i) => (
                  <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">{activity.name}</h3>
                        <span className="text-xs font-bold text-green-600 uppercase tracking-widest">{activity.type}</span>
                      </div>
                      <span className="text-xs text-gray-400 font-bold">{activity.distance}</span>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4">{activity.description}</p>
                    <a 
                      href={getGoogleMapsUrl(activity.name)} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-green-700 flex items-center hover:underline"
                    >
                      <MapPin size={12} className="mr-1" />
                      Open in Maps
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* AI Itinerary Section */}
            <section id="plan-visit">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Travel Planner</h2>
                  <p className="text-gray-600">Get a personalized sustainable itinerary based on your choices.</p>
                </div>
                <button 
                  onClick={() => setShowAIModal(true)}
                  disabled={isLoading}
                  className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-800 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all disabled:opacity-50"
                >
                  <Sparkles size={20} />
                  <span>{isLoading ? 'Generating...' : 'Start Planning'}</span>
                </button>
              </div>

              {itinerary ? (
                <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 leading-relaxed text-gray-700 whitespace-pre-wrap font-medium">
                  <div className="flex items-center space-x-2 mb-6 text-green-700 font-bold">
                    <Sparkles size={18} />
                    <span>Your Personalized ${days}-Day Itinerary</span>
                  </div>
                  {itinerary}
                </div>
              ) : (
                <div className="bg-green-50/50 p-12 rounded-[2rem] border border-dashed border-green-200 text-center">
                  <Sparkles className="mx-auto text-green-400 mb-4" size={40} />
                  <h3 className="text-lg font-bold text-green-800 mb-2">Ready for a smart plan?</h3>
                  <p className="text-green-700/60 max-w-md mx-auto">Click the button above to tell us about your trip and generate a custom guide.</p>
                </div>
              )}
            </section>

            {/* Accommodation & Food */}
            <section className="grid md:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <Hotel className="text-green-700" />
                  <h3 className="text-2xl font-bold text-gray-900">Eco Accommodations</h3>
                </div>
                <div className="space-y-4">
                  {sanctuary.accommodations.map((acc, i) => (
                    <a 
                      key={i} 
                      href={getGoogleMapsUrl(acc.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-4 p-4 rounded-2xl bg-white border border-gray-100 hover:border-green-200 transition-all group block"
                    >
                      <img src={acc.imageUrl} className="w-20 h-20 rounded-xl object-cover" />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold text-gray-900 group-hover:text-green-700">{acc.name}</h4>
                          {acc.isGreen && <div className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-bold">ECO-GOLD</div>}
                        </div>
                        <p className="text-sm text-gray-500">{acc.type}</p>
                        <p className="text-sm font-bold text-green-700 mt-1">{acc.priceRange}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <Coffee className="text-green-700" />
                  <h3 className="text-2xl font-bold text-gray-900">Local Eateries</h3>
                </div>
                <div className="space-y-4">
                  {sanctuary.restaurants.length > 0 ? sanctuary.restaurants.map((res, i) => (
                    <a 
                      key={i} 
                      href={getGoogleMapsUrl(res.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 rounded-2xl bg-white border border-gray-100 hover:border-green-200 transition-all block group"
                    >
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-gray-900 group-hover:text-green-700">{res.name}</h4>
                        <div className="text-orange-500 font-bold text-sm">★ {res.rating}</div>
                      </div>
                      <p className="text-sm text-gray-500">{res.cuisine}</p>
                    </a>
                  )) : (
                    <p className="text-gray-400 italic">No recommendations available.</p>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Price Table Card */}
            <div className="bg-white rounded-[2rem] border border-gray-200 shadow-xl overflow-hidden">
              <div className="bg-gray-900 p-6 text-white">
                <h3 className="text-xl font-bold">Official Pricing</h3>
                <p className="text-gray-400 text-xs mt-1 italic">*Prices may vary based on season</p>
              </div>
              <div className="p-6">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="text-xs text-gray-400 uppercase border-b border-gray-100">
                    <tr>
                      <th className="py-3 font-bold">Category</th>
                      <th className="py-3 font-bold text-right">Price (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    <tr>
                      <td className="py-4 text-gray-600">Indian Adult</td>
                      <td className="py-4 text-right font-bold text-gray-900">{sanctuary.entryFee.indian}</td>
                    </tr>
                    <tr>
                      <td className="py-4 text-gray-600">Foreign National</td>
                      <td className="py-4 text-right font-bold text-gray-900">{sanctuary.entryFee.foreigner}</td>
                    </tr>
                    {sanctuary.safariOptions.map((opt) => (
                      <tr key={opt.id}>
                        <td className="py-4 text-gray-600">{opt.name}</td>
                        <td className="py-4 text-right font-bold text-green-700">{opt.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <Link to={`/book/${sanctuary.id}`} className="mt-8 w-full block text-center bg-green-700 text-white py-4 rounded-xl font-bold hover:bg-green-800 transition-all">
                  Select Safaris & Book
                </Link>
              </div>
            </div>

            {/* Sustainability Tip */}
            {ecoTip && (
              <div className="bg-green-50 p-6 rounded-[2rem] border border-green-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Leaf size={60} />
                </div>
                <div className="relative z-10">
                  <h4 className="text-green-800 font-bold mb-3 flex items-center">
                    <Leaf size={18} className="mr-2" />
                    Eco-Conscious Tip
                  </h4>
                  <p className="text-green-700/80 text-sm leading-relaxed">{ecoTip}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Planner Modal */}
      {showAIModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white p-10 rounded-[2.5rem] max-w-lg w-full shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 eco-gradient rounded-xl flex items-center justify-center text-white">
                  <Sparkles size={20} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Configure Trip</h3>
              </div>
              <button onClick={() => setShowAIModal(false)} className="text-gray-400 hover:text-red-500">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Duration (Days)</label>
                <div className="flex items-center space-x-4">
                  <input 
                    type="range" min="1" max="7" 
                    value={days} onChange={(e) => setDays(parseInt(e.target.value))}
                    className="flex-1 accent-green-600"
                  />
                  <span className="font-bold text-green-700 w-8">{days}</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Budget Level</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Low', 'Mid', 'High'].map(b => (
                    <button 
                      key={b}
                      onClick={() => setBudget(b)}
                      className={`py-2 rounded-xl font-bold border-2 transition-all ${
                        budget === b ? 'border-green-600 bg-green-50 text-green-700' : 'border-gray-100 text-gray-400 hover:border-green-200'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Primary Interest</label>
                <select 
                  value={preference}
                  onChange={(e) => setPreference(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500 outline-none font-medium"
                >
                  <option>Wildlife & Safari</option>
                  <option>Photography</option>
                  <option>Trekking & Adventure</option>
                  <option>Bird Watching</option>
                  <option>Peace & Relaxation</option>
                </select>
              </div>

              <button 
                onClick={handleGenerateAI}
                className="w-full bg-green-700 text-white py-4 rounded-2xl font-bold text-lg hover:bg-green-800 transition-all shadow-xl mt-4"
              >
                Generate Itinerary
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SanctuaryDetails;
