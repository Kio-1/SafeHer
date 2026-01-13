
import React, { useState } from 'react';
import { Shield, ArrowRight, Lock, User as UserIcon, Phone } from 'lucide-react';
import { User } from '../types';

interface AuthPageProps {
  onLogin: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    emergencyId: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    onLogin({
      name: formData.name || 'Demo User',
      phone: formData.phone || '+91 99999 88888',
      emergencyId: formData.emergencyId || 'SH-7721',
      isLoggedIn: true
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#050505]">
      <div className="mb-12 text-center animate-in fade-in slide-in-from-top duration-700">
        <div className="p-4 bg-red-600 rounded-2xl inline-block shadow-2xl shadow-red-600/40 mb-4">
          <Shield size={48} className="text-white" fill="currentColor" />
        </div>
        <h1 className="text-4xl font-black tracking-tight mb-2">SafeHer</h1>
        <p className="text-gray-500 max-w-xs mx-auto">Smart women safety system powered by JIIT Team FMBY.</p>
      </div>

      <div className="glass-card w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-500">
        <div className="flex gap-4 mb-8">
          <button 
            onClick={() => setIsRegistering(false)}
            className={`flex-1 pb-4 text-sm font-bold uppercase tracking-widest border-b-2 transition-all ${!isRegistering ? 'border-red-600 text-white' : 'border-transparent text-gray-500'}`}
          >
            Login
          </button>
          <button 
            onClick={() => setIsRegistering(true)}
            className={`flex-1 pb-4 text-sm font-bold uppercase tracking-widest border-b-2 transition-all ${isRegistering ? 'border-red-600 text-white' : 'border-transparent text-gray-500'}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {isRegistering && (
            <div className="space-y-2 animate-in fade-in duration-300">
              <label className="text-[10px] uppercase font-black text-gray-500 tracking-wider">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  required
                  placeholder="Your Name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-red-500 focus:bg-white/[0.08] transition-all"
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black text-gray-500 tracking-wider">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="tel" 
                required
                placeholder="+91 00000 00000"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-red-500 focus:bg-white/[0.08] transition-all"
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          {isRegistering ? (
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black text-gray-500 tracking-wider">Emergency ID (Unique)</label>
              <div className="relative">
                <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  required
                  placeholder="e.g. SH-1234"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-red-500 focus:bg-white/[0.08] transition-all"
                  onChange={e => setFormData({...formData, emergencyId: e.target.value})}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black text-gray-500 tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-red-500 focus:bg-white/[0.08] transition-all"
                />
              </div>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl py-4 flex items-center justify-center gap-2 group shadow-xl shadow-red-600/20 transition-all active:scale-[0.98]"
          >
            <span>{isRegistering ? 'Create Account' : 'Sign In'}</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-gray-600">
          By continuing, you agree to SafeHer's Privacy Policy & Terms of Service.
        </p>
      </div>
      
      <footer className="mt-12 text-gray-600 text-[10px] uppercase tracking-widest font-bold">
        Team FMBY • JIIT Noida
      </footer>
    </div>
  );
};

export default AuthPage;
