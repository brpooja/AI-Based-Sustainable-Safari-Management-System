
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Mail, MapPin, Calendar, Clock, CheckCircle, XCircle, 
  AlertCircle, ArrowRight, Edit3, Download, X, Save, AlertTriangle, Heart
} from 'lucide-react';
import { UserProfile, Booking } from '../types';

interface ProfileProps {
  user: UserProfile;
  bookings: Booking[];
  onUpdateProfile: (profile: UserProfile) => void;
  onCancelBooking: (id: string, donate: boolean) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, bookings, onUpdateProfile, onCancelBooking }) => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<UserProfile>(user);
  const [showCancelModal, setShowCancelModal] = useState<string | null>(null);
  const [donateToEcoFund, setDonateToEcoFund] = useState(false);

  const sortedBookings = [...bookings].sort((a, b) => new Date(b.bookedAt).getTime() - new Date(a.bookedAt).getTime());

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(editForm);
    setIsEditing(false);
  };

  const handleDownloadPermit = (booking: Booking) => {
    const permitText = `
WILDLIFE ECO NETWORK - OFFICIAL ENTRY PERMIT
-------------------------------------------
Permit ID: ${booking.id}
Sanctuary: ${booking.sanctuaryName}
Date: ${booking.date}
Safari: ${booking.safariName}
Status: ${booking.status}

VISITORS:
${booking.visitors.map((v, i) => `${i+1}. ${v.name} (Age: ${v.age}, ID: ${v.idNumber})`).join('\n')}

TOTAL PAID: ₹${booking.totalAmount}
CONTRIBUTION: ₹${booking.contribution || 0}
BOOKED AT: ${new Date(booking.bookedAt).toLocaleString()}
-------------------------------------------
Please present this document along with original ID proofs.
    `.trim();

    const blob = new Blob([permitText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Permit_${booking.id}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const initiateCancel = (id: string) => {
    setShowCancelModal(id);
  };

  const confirmCancel = () => {
    if (showCancelModal) {
      onCancelBooking(showCancelModal, donateToEcoFund);
      setShowCancelModal(null);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Confirmed': return <CheckCircle className="text-green-600" size={18} />;
      case 'Cancelled': return <XCircle className="text-red-500" size={18} />;
      default: return <AlertCircle className="text-orange-500" size={18} />;
    }
  };

  const idTypeMap = (type: number) => {
    switch (type) {
      case 1: return 'Aadhar';
      case 2: return 'Voter ID';
      case 3: return 'Passport';
      default: return 'ID';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-3 gap-12">
        {/* User Info Sidebar */}
        <div className="space-y-8">
          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10 text-center relative overflow-hidden">
            {isEditing ? (
              <form onSubmit={handleUpdate} className="text-left space-y-4 relative z-10 animate-in fade-in duration-300">
                <div className="flex justify-between items-center mb-6">
                   <h3 className="text-xl font-bold">Edit Profile</h3>
                   <button type="button" onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-red-500"><X size={20} /></button>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Name</label>
                  <input 
                    type="text" 
                    value={editForm.name} 
                    onChange={e => setEditForm({...editForm, name: e.target.value})}
                    className="w-full mt-1 px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Age</label>
                  <input 
                    type="number" 
                    min="1"
                    value={editForm.age} 
                    onChange={e => setEditForm({...editForm, age: Math.max(1, parseInt(e.target.value) || 0)})}
                    className="w-full mt-1 px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Location</label>
                  <input 
                    type="text" 
                    value={editForm.location} 
                    onChange={e => setEditForm({...editForm, location: e.target.value})}
                    className="w-full mt-1 px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                  />
                </div>
                <button type="submit" className="w-full mt-6 flex items-center justify-center space-x-2 bg-green-700 text-white py-3 rounded-xl font-bold hover:bg-green-800 transition-all">
                  <Save size={18} />
                  <span>Save Changes</span>
                </button>
              </form>
            ) : (
              <div className="relative z-10">
                <div className="w-24 h-24 eco-gradient rounded-3xl flex items-center justify-center text-white text-4xl font-bold mx-auto mb-6 shadow-lg">
                  {user.name.charAt(0)}
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
                <p className="text-green-700 font-medium mb-8">Eco-Network Member</p>
                
                <div className="space-y-4 text-left border-t border-gray-50 pt-8">
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Mail size={18} className="text-gray-400" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Calendar size={18} className="text-gray-400" />
                    <span className="text-sm">{user.age} Years Old</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <MapPin size={18} className="text-gray-400" />
                    <span className="text-sm">{user.location}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    setEditForm(user);
                    setIsEditing(true);
                  }}
                  className="mt-10 w-full flex items-center justify-center space-x-2 py-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  <Edit3 size={16} />
                  <span>Edit Profile</span>
                </button>
              </div>
            )}
          </div>

          <div className="bg-green-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-4">Your Footprint</h3>
              <div className="space-y-6">
                <div>
                  <div className="text-3xl font-bold">{bookings.filter(b => b.status === 'Confirmed').length}</div>
                  <div className="text-xs text-green-300 uppercase tracking-widest font-bold">Safaris Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">₹{(bookings.reduce((acc, b) => acc + (b.contribution || 0), 0) + bookings.filter(b => b.donateToEcoFund).length).toFixed(0)}</div>
                  <div className="text-xs text-green-300 uppercase tracking-widest font-bold">Total Eco Contribution</div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 opacity-10">
              <Clock size={160} />
            </div>
          </div>
        </div>

        {/* History Area */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-3xl font-bold text-gray-900">Booking History</h2>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>{bookings.length} Total Reservations</span>
            </div>
          </div>

          {sortedBookings.length > 0 ? (
            <div className="space-y-6">
              {sortedBookings.map((booking) => (
                <div key={booking.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:border-green-200 transition-colors">
                  <div className="p-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                      <div>
                        <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                          <span>{booking.id}</span>
                          <span>•</span>
                          <span>Booked on {new Date(booking.bookedAt).toLocaleDateString()}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{booking.sanctuaryName}</h3>
                      </div>
                      <div className={`flex items-center space-x-2 px-4 py-2 rounded-full font-bold text-sm ${
                        booking.status === 'Confirmed' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
                      }`}>
                        {getStatusIcon(booking.status)}
                        <span>{booking.status}</span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 bg-gray-50 p-6 rounded-2xl">
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Safari Type</div>
                        <div className="font-bold text-gray-900">{booking.safariName}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Visit Date</div>
                        <div className="font-bold text-gray-900">{booking.date}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Total Paid</div>
                        <div className="font-bold text-green-700">₹{booking.totalAmount}</div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Visitor Details</h4>
                      <div className="flex flex-wrap gap-3">
                        {booking.visitors.map((v, i) => (
                          <div key={i} className="px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-xs">
                            <span className="font-bold text-gray-900">{v.name}</span>
                            <span className="text-gray-400 mx-1">({v.age})</span>
                            <span className="text-gray-400 mx-1">|</span>
                            <span className="text-gray-500 uppercase">{idTypeMap(v.idType)}: {v.idNumber}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {(booking.donateToEcoFund || booking.contribution > 0) && (
                       <div className="mt-4 flex flex-col space-y-2">
                          {booking.contribution > 0 && (
                            <div className="flex items-center space-x-2 text-xs font-bold text-green-700 bg-green-50 px-3 py-2 rounded-xl border border-green-100">
                               <Heart size={14} />
                               <span>₹{booking.contribution} Conservation Contribution included</span>
                            </div>
                          )}
                          {booking.donateToEcoFund && (
                             <div className="flex items-center space-x-2 text-xs font-bold text-green-700 bg-green-50 px-3 py-2 rounded-xl border border-green-100">
                                <Heart size={14} />
                                <span>₹1 Eco Fund Donation included (Cancellation)</span>
                             </div>
                          )}
                       </div>
                    )}
                  </div>
                  
                  <div className="bg-gray-50/50 px-8 py-4 border-t border-gray-50 flex justify-between items-center">
                    {booking.status === 'Confirmed' ? (
                      <div className="flex space-x-4">
                        <button 
                          onClick={() => handleDownloadPermit(booking)}
                          className="text-green-700 font-bold text-sm hover:underline flex items-center space-x-1"
                        >
                          <Download size={14} />
                          <span>Download Permit</span>
                        </button>
                        <button 
                          onClick={() => initiateCancel(booking.id)}
                          className="text-red-500 font-bold text-sm hover:underline flex items-center space-x-1"
                        >
                          <X size={14} />
                          <span>Cancel Trip</span>
                        </button>
                      </div>
                    ) : (
                       <span className="text-xs text-gray-400">Reservation Voided</span>
                    )}
                    <span className="text-xs text-gray-400 italic">E-mail: {booking.email}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-[2.5rem] border border-gray-100 p-20 text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                <Clock size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No bookings yet</h3>
              <p className="text-gray-500 max-w-xs mx-auto mb-8">Ready to explore the wild? Your past and future safaris will appear here.</p>
              <button 
                onClick={() => navigate('/explore')}
                className="bg-green-700 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-800 transition-all"
              >
                Start Exploring
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Cancellation Confirmation Dialog */}
      {showCancelModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-3xl max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-300">
            <AlertTriangle size={48} className="text-red-500 mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Cancel Trip?</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Are you sure you want to cancel this booking? This action is irreversible.
            </p>
            
            <div className="bg-green-50 p-6 rounded-2xl border border-green-100 mb-8">
              <div className="flex items-start space-x-3">
                <Heart className="text-green-600 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-bold text-green-800 text-sm">Contribute to Eco Fund?</h4>
                  <p className="text-xs text-green-700/80 mt-1">
                    Instead of a full refund, would you like to donate ₹1 of the refund amount to the Forest Conservation Fund?
                  </p>
                  <label className="mt-3 flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded text-green-600 focus:ring-green-500 cursor-pointer"
                      checked={donateToEcoFund}
                      onChange={(e) => setDonateToEcoFund(e.target.checked)}
                    />
                    <span className="ml-2 text-xs font-bold text-green-900">Yes, donate ₹1</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setShowCancelModal(null)}
                className="bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200"
              >
                Go Back
              </button>
              <button 
                onClick={confirmCancel}
                className="bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600"
              >
                Cancel Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
