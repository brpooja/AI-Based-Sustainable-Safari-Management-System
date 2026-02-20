
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import SanctuaryDetails from './pages/SanctuaryDetails';
import Booking from './pages/Booking';
import ImpactReport from './pages/ImpactReport';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import { UserProfile, Booking as BookingType } from './types';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [bookings, setBookings] = useState<BookingType[]>([]);

  const handleLogin = (profile: UserProfile) => {
    setUser(profile);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  const updateProfile = (profile: UserProfile) => {
    setUser(profile);
  };

  const addBooking = (booking: BookingType) => {
    setBookings(prev => [...prev, booking]);
  };

  const cancelBooking = (id: string, donate: boolean = false) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'Cancelled' as const, donateToEcoFund: donate } : b));
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/sanctuary/:id" element={<SanctuaryDetails />} />
            <Route 
              path="/book/:id" 
              element={isLoggedIn ? <Booking onBookingComplete={addBooking} onBookingCancel={cancelBooking} /> : <Navigate to="/login" />} 
            />
            <Route path="/impact" element={<ImpactReport />} />
            <Route path="/login" element={<Auth onLogin={handleLogin} />} />
            <Route 
              path="/profile" 
              element={isLoggedIn && user ? <Profile user={user} bookings={bookings} onUpdateProfile={updateProfile} onCancelBooking={cancelBooking} /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
        
        {/* Sustainable Footer */}
        <footer className="bg-gray-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-2">
                <div className="flex items-center space-x-2 mb-6">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                    <span className="text-lg">🌿</span>
                  </div>
                  <span className="text-2xl font-bold">Wildlife Eco Network</span>
                </div>
                <p className="text-gray-400 max-w-sm leading-relaxed">
                  Protecting India's heritage through responsible, transparent, and sustainable wildlife tourism. Join our mission to preserve the wild for generations to come.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-green-500">Quick Links</h4>
                <ul className="space-y-4 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Sanctuary Explorer</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Carbon Calculator</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Impact Reports</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Eco-Stays</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-green-500">Contact</h4>
                <ul className="space-y-4 text-gray-400">
                  <li>support@wildlifeeco.org</li>
                  <li>+91 1800-SAFE-WILD</li>
                  <li>Pune, India</li>
                </ul>
              </div>
            </div>
            <div>AI Wildlife Project</div>
            <div>
            Developed by:  
            Vaishnavi Dixit | Aishwarya Kute | Pooja Balaji | Mokshada Raumnauth
            </div>
            <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
              <p>© TEAM PROJECT 2026 Wildlife Eco Network. All rights reserved.</p>
              <div className="flex space-x-6">
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Terms of Service</a>
                <a href="#" className="hover:text-white">Eco Certification</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;

