import { supabase } from "../supabaseClient"
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Mail, Lock, User, Calendar, MapPin } from 'lucide-react';
import { UserProfile } from '../types';

const Auth: React.FC<{ onLogin: (profile: UserProfile) => void }> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: 18,
    location: '',
    password: ''
  });
  
  const navigate = useNavigate();

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if(formData.password.length < 6){
    alert("Password must be 6 characters")
    return
  }

  if(isLogin){
    // LOGIN
    const { data, error } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password
    })

    if(error){
      alert(error.message)
      return
    }

    onLogin({
      name: data.user?.email || "User",
      email: formData.email,
      age: formData.age,
      location: formData.location
    })

    navigate("/")
  }
  else{
    // SIGNUP
    const { data, error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password
    })

    if(error){
      alert(error.message)
      return
    }

    await supabase.from("profiles").insert({
      id: data.user?.id,
      name: formData.name,
      email: formData.email,
      age: formData.age,
      location: formData.location
    })

    alert("Account created! Now login.")
    setIsLogin(true)
  }
};


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'age' ? parseInt(value) : value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-green-900 p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <Leaf size={100} className="absolute -left-10 -top-10 rotate-12" />
            <Leaf size={100} className="absolute -right-10 bottom-0 -rotate-45" />
          </div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4">
              <Leaf className="text-green-800" size={24} />
            </div>
            <h2 className="text-2xl font-bold text-white">{isLogin ? 'Welcome Back' : 'Join the Network'}</h2>
            <p className="text-green-100/70 text-sm mt-1">Sustainable wildlife tourism starts here.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          {!isLogin && (
            <>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input required name="name" type="text" value={formData.name} onChange={handleChange} className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none" placeholder="John Doe" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Age</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required name="age" type="number" value={formData.age} onChange={handleChange} className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none" placeholder="25" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required name="location" type="text" value={formData.location} onChange={handleChange} className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none" placeholder="Mumbai" />
                  </div>
                </div>
              </div>
            </>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input required name="email" type="email" value={formData.email} onChange={handleChange} className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none" placeholder="john@example.com" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input required name="password" type="password" value={formData.password} onChange={handleChange} className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:ring-2 focus:ring-green-500 outline-none" placeholder="••••••••" />
            </div>
          </div>

          <button type="submit" className="w-full bg-green-700 text-white py-4 rounded-xl font-bold hover:bg-green-800 transition-all shadow-lg shadow-green-900/10">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>

          <div className="text-center">
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-bold text-green-700 hover:text-green-800"
            >
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Auth;
