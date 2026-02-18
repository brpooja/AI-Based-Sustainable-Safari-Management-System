
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, AlertCircle, Users, Calendar as CalendarIcon, 
  Trash2, Plus, ArrowRight, ShieldCheck, Mail, Loader2, Heart,
  IndianRupee
} from 'lucide-react';
import { SANCTUARIES } from '../data/sanctuaries';
import { Visitor, SafariOption, Booking as BookingType } from '../types';

interface BookingProps {
  onBookingComplete: (booking: BookingType) => void;
  onBookingCancel: (id: string, donate: boolean) => void;
}

const Booking: React.FC<BookingProps> = ({ onBookingComplete, onBookingCancel }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const sanctuary = SANCTUARIES.find(s => s.id === id);
  
  const [step, setStep] = useState(1);
  const [selectedSafari, setSelectedSafari] = useState<SafariOption | null>(null);
  const [date, setDate] = useState('');
  const [visitors, setVisitors] = useState<Visitor[]>([
    { name: '', age: 1, gender: 'Male', idType: 1, idNumber: '' }
  ]);
  const [email, setEmail] = useState('');
  const [contribution, setContribution] = useState<number>(0);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [donateToEcoFund, setDonateToEcoFund] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [currentBookingId, setCurrentBookingId] = useState('');

  if (!sanctuary) return <div className="p-20 text-center">Sanctuary not found</div>;

  const handleAddVisitor = () => {
    setVisitors([...visitors, { name: '', age: 1, gender: 'Male', idType: 1, idNumber: '' }]);
  };

  const handleRemoveVisitor = (index: number) => {
    setVisitors(visitors.filter((_, i) => i !== index));
  };

  const updateVisitor = (index: number, field: keyof Visitor, value: any) => {
    const updated = [...visitors];
    updated[index] = { ...updated[index], [field]: value };
    setVisitors(updated);
  };

  const safariTotal = (selectedSafari?.price || 0) + (sanctuary.entryFee.indian * visitors.length);
  const finalTotal = safariTotal + 250 + contribution;

  const handleConfirmAndPay = () => {
    const bookingId = `WEN-${Math.floor(Math.random() * 999999)}`;
    setCurrentBookingId(bookingId);
    
    const newBooking: BookingType = {
      id: bookingId,
      sanctuaryId: sanctuary.id,
      sanctuaryName: sanctuary.name,
      date: date,
      safariId: selectedSafari?.id || '',
      safariName: selectedSafari?.name || '',
      visitors: visitors,
      totalAmount: finalTotal,
      contribution: contribution,
      status: 'Confirmed',
      email: email,
      bookedAt: new Date().toISOString()
    };
    
    onBookingComplete(newBooking);
    setStep(4);
    
    setSendingEmail(true);
    setTimeout(() => {
      setSendingEmail(false);
      setEmailSent(true);
    }, 3000);
  };

  const handleCancelBooking = () => {
    setShowCancelModal(true);
  };

  const confirmCancel = () => {
    onBookingCancel(currentBookingId, donateToEcoFund);
    setShowCancelModal(false);
    navigate('/profile');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-12">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-1 items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
              step >= s ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {step > s ? <CheckCircle2 size={20} /> : s}
            </div>
            {s < 3 && <div className={`h-1 flex-1 mx-4 rounded-full ${step > s ? 'bg-green-600' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <h2 className="text-3xl font-bold text-gray-900">Select Your Experience</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {sanctuary.safariOptions.map((opt) => (
              <div 
                key={opt.id}
                onClick={() => setSelectedSafari(opt)}
                className={`p-6 rounded-2xl border-2 transition-all cursor-pointer ${
                  selectedSafari?.id === opt.id ? 'border-green-600 bg-green-50' : 'border-gray-100 hover:border-green-200'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-xl text-gray-900">{opt.name}</h3>
                  <div className="text-green-700 font-bold">₹{opt.price}</div>
                </div>
                <p className="text-gray-500 text-sm mb-4">{opt.description}</p>
                <div className="flex items-center text-xs text-gray-400 font-medium">
                  <Users size={14} className="mr-1" />
                  <span>Max Capacity: {opt.capacity} persons</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <label className="block text-sm font-bold text-gray-700 uppercase mb-4 tracking-wider">Choose Visit Date</label>
            <div className="relative max-w-xs">
              <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="date" 
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <button 
            disabled={!selectedSafari || !date}
            onClick={() => setStep(2)}
            className="w-full bg-green-700 text-white py-4 rounded-2xl font-bold text-lg hover:bg-green-800 transition-all disabled:opacity-50 shadow-xl"
          >
            Next: Add Visitors
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold text-gray-900">Visitor Details</h2>
            <button onClick={handleAddVisitor} className="flex items-center space-x-2 text-green-700 font-bold hover:text-green-800">
              <Plus size={20} />
              <span>Add Member</span>
            </button>
          </div>

          <div className="space-y-6">
            {visitors.map((visitor, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-200 relative">
                <div className="absolute top-6 right-6">
                  {visitors.length > 1 && (
                    <button onClick={() => handleRemoveVisitor(idx)} className="text-gray-400 hover:text-red-600">
                      <Trash2 size={20} />
                    </button>
                  )}
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="As per ID proof"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500"
                      value={visitor.name}
                      onChange={(e) => updateVisitor(idx, 'name', e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase">Age</label>
                      <input 
                        type="number" 
                        min="1"
                        placeholder="Age"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500"
                        value={visitor.age || ''}
                        onChange={(e) => updateVisitor(idx, 'age', Math.max(1, parseInt(e.target.value) || 0))}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase">Gender</label>
                      <select 
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500"
                        value={visitor.gender}
                        onChange={(e) => updateVisitor(idx, 'gender', e.target.value)}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">ID Type</label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500"
                      value={visitor.idType}
                      onChange={(e) => updateVisitor(idx, 'idType', parseInt(e.target.value))}
                    >
                      <option value={1}>Aadhar Card</option>
                      <option value={2}>Voter ID</option>
                      <option value={3}>Passport</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">ID Number</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500"
                      value={visitor.idNumber}
                      onChange={(e) => updateVisitor(idx, 'idNumber', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
            <label className="block text-sm font-bold text-green-800 uppercase mb-2">Confirmation Email</label>
            <input 
              type="email" 
              placeholder="Where should we send your permit?"
              className="w-full px-4 py-3 rounded-xl border border-green-200 outline-none focus:ring-2 focus:ring-green-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex space-x-4">
            <button onClick={() => setStep(1)} className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all">
              Back
            </button>
            <button 
              disabled={visitors.some(v => !v.name || !v.idNumber || v.age <= 0) || !email}
              onClick={() => setStep(3)}
              className="flex-[2] bg-green-700 text-white py-4 rounded-2xl font-bold hover:bg-green-800 transition-all shadow-xl"
            >
              Summary & Payment
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <h2 className="text-3xl font-bold text-gray-900">Review & Contribution</h2>
          
          <div className="bg-green-900 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="text-green-400" />
                <h3 className="text-xl font-bold">Conservation Contribution</h3>
              </div>
              <p className="text-green-100/70 text-sm mb-6 leading-relaxed">
                Your contribution goes directly towards ranger equipment and forest protection in ${sanctuary.name}. 
                Be a willing guardian of the wild.
              </p>
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-green-800" size={18} />
                  <input 
                    type="number" 
                    min="0"
                    placeholder="Willing amount"
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-white text-gray-900 outline-none focus:ring-2 focus:ring-green-400 font-bold"
                    value={contribution || ''}
                    onChange={(e) => setContribution(Math.max(0, parseInt(e.target.value) || 0))}
                  />
                </div>
                <div className="flex space-x-2">
                  {[100, 500, 1000].map(amt => (
                    <button 
                      key={amt}
                      onClick={() => setContribution(amt)}
                      className={`px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                        contribution === amt ? 'bg-white text-green-900' : 'bg-green-800 text-green-300 hover:bg-green-700'
                      }`}
                    >
                      +₹{amt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-800 rounded-full -mr-16 -mt-16 opacity-30" />
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-start pb-6 border-b border-gray-100">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{sanctuary.name}</h3>
                  <div className="flex items-center text-gray-500 mt-1">
                    <CalendarIcon size={16} className="mr-2" />
                    <span>{date}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-green-700 font-bold">{selectedSafari?.name}</div>
                  <div className="text-sm text-gray-400 italic">Official State Safari</div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Pricing Breakdown</h4>
                <div className="flex justify-between text-gray-600">
                  <span>Safari & Entry Fee</span>
                  <span>₹{safariTotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Sustainability Cess</span>
                  <span className="text-green-600">₹250</span>
                </div>
                {contribution > 0 && (
                  <div className="flex justify-between text-green-700 font-bold bg-green-50 px-3 py-2 rounded-lg">
                    <span>Conservation Contribution</span>
                    <span>₹{contribution}</span>
                  </div>
                )}
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-xl font-bold text-gray-900">
                  <span>Total Amount</span>
                  <span>₹{finalTotal}</span>
                </div>
              </div>
            </div>
            <button 
              onClick={handleConfirmAndPay}
              className="w-full bg-green-700 text-white py-6 font-bold text-xl hover:bg-green-800 transition-all flex items-center justify-center space-x-3"
            >
              <span>Confirm & Pay Now</span>
              <ArrowRight size={24} />
            </button>
          </div>
          <button onClick={() => setStep(2)} className="w-full text-gray-500 font-bold hover:text-gray-700">Go Back</button>
        </div>
      )}

      {step === 4 && (
        <div className="text-center py-10 animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
            <CheckCircle2 size={56} />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Booking Successful!</h2>
          
          <div className="max-w-md mx-auto mb-8">
            {sendingEmail ? (
              <div className="flex items-center justify-center space-x-3 p-4 bg-blue-50 text-blue-700 rounded-2xl border border-blue-100">
                <Loader2 className="animate-spin" size={20} />
                <span className="font-semibold">Sending confirmation email to {email}...</span>
              </div>
            ) : emailSent ? (
              <div className="flex items-center justify-center space-x-3 p-4 bg-green-50 text-green-700 rounded-2xl border border-green-100">
                <Mail size={20} />
                <span className="font-semibold">Confirmation email sent to {email}!</span>
              </div>
            ) : null}
          </div>

          <p className="text-gray-600 text-lg max-w-md mx-auto mb-8">
            Your permits have been issued. Official receipt and entry passes are attached to the email sent.
          </p>
          
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 max-w-sm mx-auto mb-12">
            <div className="flex items-center justify-center space-x-2 text-green-700 font-bold mb-4">
              <ShieldCheck size={20} />
              <span>Official Permit ID: {currentBookingId}</span>
            </div>
            <p className="text-xs text-gray-400 italic leading-relaxed">
              Please present a soft copy of this permit and your original IDs at the forest entry gate.
            </p>
          </div>
          
          <div className="flex flex-col space-y-4 max-w-xs mx-auto">
            <button 
              onClick={() => navigate('/profile')} 
              className="bg-green-700 text-white py-4 rounded-xl font-bold hover:bg-green-800 transition-all shadow-lg"
            >
              View My Bookings
            </button>
            <button 
              onClick={handleCancelBooking}
              className="text-red-500 font-bold py-2 hover:text-red-700 flex items-center justify-center space-x-2"
            >
              <AlertCircle size={18} />
              <span>Cancel Reservation</span>
            </button>
          </div>
        </div>
      )}

      {/* Cancellation Modal with Eco-Fund Donation */}
      {showCancelModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-3xl max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-300">
            <AlertCircle size={48} className="text-red-500 mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Cancel Reservation?</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Are you sure you want to cancel your safari at {sanctuary.name}? 
            </p>
            
            <div className="bg-green-50 p-6 rounded-2xl border border-green-100 mb-8">
              <div className="flex items-start space-x-3">
                <Heart className="text-green-600 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-bold text-green-800 text-sm">Contribute to Eco Fund?</h4>
                  <p className="text-xs text-green-700/80 mt-1">
                    Instead of a full refund, would you like to donate ₹1 to the Forest Conservation Fund?
                  </p>
                  <label className="mt-3 flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded text-green-600 focus:ring-green-500"
                      checked={donateToEcoFund}
                      onChange={(e) => setDonateToEcoFund(e.target.checked)}
                    />
                    <span className="ml-2 text-xs font-bold text-green-900">Yes, donate ₹1 to Eco Fund</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setShowCancelModal(false)}
                className="bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200"
              >
                Keep Booking
              </button>
              <button 
                onClick={confirmCancel}
                className="bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;
