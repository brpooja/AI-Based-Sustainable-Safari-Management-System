
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Compass, CloudSun, TreePine, ArrowRight, IndianRupee } from 'lucide-react';
import { SANCTUARIES } from '../data/sanctuaries';

const Home: React.FC = () => {
  const featured = SANCTUARIES.slice(0, 3);

  return (
    <div className="flex flex-col space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover brightness-50"
            alt="Majestic Tiger"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-green-500/20 backdrop-blur-md px-3 py-1 rounded-full text-green-300 text-sm font-medium mb-6">
              <TreePine size={16} />
              <span>Pioneering Sustainable Wildlife Tourism</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Respect Nature, <br />
              <span className="text-green-400 italic">Experience Wild.</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-lg">
              Explore India's majestic wildlife sanctuaries with carbon-conscious itineraries and community-driven experiences.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/explore" className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-all shadow-xl text-center">
                Explore Sanctuaries
              </Link>
              <Link to="/impact" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all text-center">
                View Impact Report
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Sanctuaries', value: '100+' },
            { label: 'States Covered', value: '28' },
            { label: 'Eco-Lodges', value: '500+' },
            { label: 'Community Partners', value: '1.2k' }
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 bg-white rounded-2xl shadow-sm border border-green-50">
              <div className="text-3xl font-bold text-green-800 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Sanctuaries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Destinations</h2>
            <p className="text-gray-600">Discover handpicked sanctuaries for your next eco-conscious adventure.</p>
          </div>
          <Link to="/explore" className="hidden sm:flex items-center space-x-2 text-green-700 font-semibold hover:text-green-800 transition-colors">
            <span>View All</span>
            <ArrowRight size={20} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {featured.map((item) => (
            <Link key={item.id} to={`/sanctuary/${item.id}`} className="group relative bg-white rounded-3xl overflow-hidden shadow-lg transition-transform hover:-translate-y-2">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors">{item.name}</h3>
                  <div className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded-md font-bold">{item.state}</div>
                </div>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">{item.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-green-700 font-medium">
                    <IndianRupee size={14} className="mr-1" />
                    <span>From {item.entryFee.indian}</span>
                  </div>
                  <div className="flex items-center text-gray-500 italic">
                    <CloudSun size={14} className="mr-1" />
                    <span>{item.bestTimeToVisit.split(' to ')[0]}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Core Features */}
      <section className="bg-green-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-16">Why Wildlife Eco Network?</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                icon: ShieldCheck, 
                title: 'Official Integration', 
                desc: 'Access verified prices, timings, and direct booking links from state forest departments.' 
              },
              { 
                icon: Compass, 
                title: 'AI Itineraries', 
                desc: 'Get personalized, sustainable travel plans generated instantly for any sanctuary.' 
              },
              { 
                icon: CloudSun, 
                title: 'Impact Tracking', 
                desc: 'Visualize ecological efforts and ranger fund allocations across different Indian states.' 
              }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-green-800 rounded-2xl flex items-center justify-center text-green-400 mb-6">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-green-100/70">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
