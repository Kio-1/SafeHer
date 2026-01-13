
import React, { useState } from 'react';
import { Volume2, Phone, Shield, MapPin, Bell, Settings, Info, Plus, Users, X, Zap, Activity, Send } from 'lucide-react';
import { SOSState, Contact, User } from '../types';

interface DashboardProps {
  user: User;
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
  sosState: SOSState;
  countdown: number;
  isSirenActive: boolean;
  setIsSirenActive: (val: boolean) => void;
  handleSOSClick: () => void;
  triggerTargetedSOS: (contact: Contact) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  contacts, 
  setContacts, 
  sosState, 
  countdown, 
  isSirenActive, 
  setIsSirenActive, 
  handleSOSClick,
  triggerTargetedSOS
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', phone: '' });

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (newContact.name && newContact.phone) {
      const contact: Contact = {
        id: Date.now().toString(),
        name: newContact.name,
        phone: newContact.phone,
        initials: newContact.name.substring(0, 2).toUpperCase()
      };
      setContacts([...contacts, contact]);
      setNewContact({ name: '', phone: '' });
      setShowAddModal(false);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">Welcome, {user.name}</h1>
          <p className="text-gray-400 text-sm">Dashboard Overview • Status: <span className="text-green-500 font-medium">Secured</span></p>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <div className="px-3 md:px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">Live GPS</span>
          </div>
          <div className="px-3 md:px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">
            ID: {user.emergencyId}
          </div>
        </div>
      </div>

      {/* SOS HUB - Full Screen Main Trigger */}
      <div className={`relative glass-card p-6 md:p-16 flex flex-col items-center justify-center overflow-hidden min-h-[450px] md:min-h-[550px] transition-all duration-700 ${sosState === SOSState.ACTIVE ? 'border-red-600 shadow-[0_0_80px_rgba(239,68,68,0.2)]' : ''}`}>
        <div className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${sosState === SOSState.ACTIVE ? 'opacity-15' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-red-600 animate-pulse"></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center gap-8 md:gap-12 w-full">
          <div className="text-center">
            <h2 className={`text-xs md:text-sm font-black uppercase tracking-[0.4em] mb-2 transition-colors ${sosState === SOSState.ACTIVE ? 'text-white' : 'text-red-500'}`}>
              Emergency Command Hub
            </h2>
            <p className="text-gray-400 text-[9px] md:text-[10px] uppercase tracking-widest font-bold">Team FMBY • JIIT Noida • Sector 128</p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 w-full">
            {/* Simulation Triggers - Vertical on Desktop, Grid on Mobile */}
            <div className="grid grid-cols-2 md:flex md:flex-col gap-4 w-full md:w-auto order-2 md:order-1">
              <button 
                onClick={() => { if(sosState === SOSState.IDLE) handleSOSClick(); }}
                className="glass-card p-5 flex flex-col md:flex-row items-center justify-center gap-3 hover:bg-white/5 transition-all border-white/10 bg-white/[0.02] active:scale-95"
              >
                <Bell size={20} className="text-yellow-500" />
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-center">Shake Trigger</span>
              </button>
              <button 
                onClick={() => { if(sosState === SOSState.IDLE) handleSOSClick(); }}
                className="glass-card p-5 flex flex-col md:flex-row items-center justify-center gap-3 hover:bg-white/5 transition-all border-white/10 bg-white/[0.02] active:scale-95"
              >
                <Zap size={20} className="text-blue-400" />
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-center">Power Pulse</span>
              </button>
            </div>

            {/* Central Main SOS Button */}
            <div className="relative order-1 md:order-2">
              {sosState === SOSState.COUNTDOWN && (
                <div className="absolute inset-[-2.5rem] md:inset-[-4rem] border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
              )}
              {sosState === SOSState.ACTIVE && (
                <div className="absolute inset-[-4rem] md:inset-[-6rem] border-4 border-red-600 rounded-full animate-ping opacity-25"></div>
              )}
              <button 
                onClick={handleSOSClick}
                className={`w-52 h-52 md:w-72 md:h-72 rounded-full flex flex-col items-center justify-center transition-all duration-300 relative z-10 ${
                  sosState === SOSState.IDLE 
                    ? 'bg-red-600 hover:bg-red-700 shadow-[0_0_60px_rgba(239,68,68,0.4)]' 
                    : sosState === SOSState.COUNTDOWN 
                      ? 'bg-gray-800 border-2 border-red-600/50' 
                      : 'bg-red-600 sos-glow'
                }`}
              >
                {sosState === SOSState.COUNTDOWN ? (
                  <span className="text-6xl md:text-8xl font-black text-white">{countdown}</span>
                ) : (
                  <>
                    <Shield size={36} className={`mb-3 transition-opacity ${sosState === SOSState.ACTIVE ? 'opacity-100 animate-pulse' : 'opacity-30'}`} fill="currentColor" />
                    <span className="text-4xl md:text-6xl font-black tracking-widest">SOS</span>
                    <span className="text-[10px] md:text-xs mt-4 font-bold opacity-75 uppercase tracking-[0.3em]">
                      {sosState === SOSState.ACTIVE ? 'CANCEL ALARM' : 'PANIC TRIGGER'}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Status Indicators */}
            <div className="grid grid-cols-2 md:flex md:flex-col gap-4 w-full md:w-auto order-3">
              <div className={`p-5 rounded-xl border flex items-center justify-center gap-3 transition-all ${sosState === SOSState.ACTIVE ? 'bg-red-500/10 border-red-500/50 text-red-500' : 'bg-white/5 border-white/5 text-gray-600'}`}>
                <Activity size={20} className={sosState === SOSState.ACTIVE ? 'animate-pulse' : ''} />
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">Live Sync</span>
              </div>
              <div className={`p-5 rounded-xl border flex items-center justify-center gap-3 transition-all ${sosState === SOSState.ACTIVE ? 'bg-red-500/10 border-red-500/50 text-red-500' : 'bg-white/5 border-white/5 text-gray-600'}`}>
                <Send size={20} />
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">Alerts Out</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Map, Interactive Contacts, and Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Real-time Map Visual */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-6">
            <MapPin size={18} className="text-red-500" />
            <h2 className="font-bold uppercase tracking-widest text-[10px] text-gray-400">Location Monitor</h2>
          </div>
          <div className="aspect-video bg-[#0a0a0a] rounded-xl border border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-8 h-8 bg-red-500 rounded-full animate-pulse relative">
                <div className="absolute inset-[-1.5rem] bg-red-500/20 rounded-full animate-ping"></div>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-black/90 backdrop-blur-md px-3 py-2 rounded-lg border border-white/10 text-[9px] font-bold flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                JIIT Noida, Sec-128
              </div>
              <span className="text-gray-500 font-black tracking-widest">ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Interactive Emergency Circle */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Users size={18} className="text-red-500" />
              <h2 className="font-bold uppercase tracking-widest text-[10px] text-gray-400">Emergency Circle</h2>
            </div>
            <button onClick={() => setShowAddModal(true)} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <Plus size={16} />
            </button>
          </div>
          <div className="space-y-3">
            {contacts.length === 0 ? (
              <div className="py-10 text-center text-gray-500">
                <p className="text-xs uppercase font-bold">No contacts added</p>
              </div>
            ) : (
              contacts.map(c => (
                <button 
                  key={c.id} 
                  onClick={() => triggerTargetedSOS(c)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-red-600/10 hover:border-red-600/20 transition-all group active:scale-[0.98]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 text-[10px] font-black uppercase group-hover:bg-red-600 group-hover:text-white transition-all">
                      {c.initials}
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold">{c.name}</p>
                      <p className="text-[9px] text-gray-500 font-mono tracking-tighter uppercase">Send Instant Alert</p>
                    </div>
                  </div>
                  <Send size={14} className="text-gray-600 group-hover:text-red-500 transition-colors" />
                </button>
              ))
            )}
          </div>
        </div>

        {/* Quick Action Center */}
        <div className="glass-card p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-6">
            <Settings size={18} className="text-red-500" />
            <h2 className="font-bold uppercase tracking-widest text-[10px] text-gray-400">Manual Overrides</h2>
          </div>
          <div className="space-y-3">
            <button 
              onClick={() => setIsSirenActive(!isSirenActive)}
              className={`w-full p-4 rounded-xl flex items-center gap-4 transition-all border ${isSirenActive ? 'bg-red-600 border-red-400 text-white shadow-lg shadow-red-600/30' : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'}`}
            >
              <div className="p-2 rounded-lg bg-white/10">
                <Volume2 size={20} className={isSirenActive ? 'animate-bounce' : ''} />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-widest">{isSirenActive ? 'Siren Active' : 'Test Siren'}</p>
                <p className="text-[9px] opacity-60">High Intensity Sonic Deterrent</p>
              </div>
            </button>
            <button className="w-full p-4 rounded-xl flex items-center gap-4 bg-white/5 border border-white/5 text-gray-400 hover:bg-red-600/10 hover:text-red-500 hover:border-red-500/20 transition-all">
              <div className="p-2 rounded-lg bg-white/10">
                <Phone size={20} />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-widest">Police Dispatch</p>
                <p className="text-[9px] opacity-60">Emergency Line 112 / 100</p>
              </div>
            </button>
          </div>
          <div className="mt-6 pt-6 border-t border-white/5 flex gap-3 text-[9px] text-gray-600 uppercase font-black tracking-widest">
            <Info size={14} className="text-red-500/50" />
            <span>Ready for Response</span>
          </div>
        </div>
      </div>

      {/* Shared Add Contact Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="glass-card p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200 border-red-600/20">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">New Trusted Contact</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <form onSubmit={handleAddContact} className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Name</label>
                <input autoFocus required type="text" value={newContact.name} onChange={e => setNewContact({...newContact, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="e.g. Maria Khan" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Contact Number</label>
                <input required type="tel" value={newContact.phone} onChange={e => setNewContact({...newContact, phone: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" placeholder="+91 00000 00000" />
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-gray-500 font-bold hover:bg-white/5 transition-colors uppercase text-xs">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20 uppercase text-xs">Add Now</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
