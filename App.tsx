
import React, { useState, useEffect, useRef } from 'react';
import { Shield, Home, Users, History, Settings, LogOut, Bell, Menu, X } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import ContactsPage from './pages/ContactsPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import AuthPage from './pages/AuthPage';
import { User, Contact, SOSState, TimelineEvent } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'contacts' | 'history' | 'settings'>('dashboard');
  const [user, setUser] = useState<User | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>([
    { id: '1', name: 'Sakshi', phone: '+91 9876543210', initials: 'SB' },
    { id: '2', name: 'Ramneek', phone: '+91 9876543211', initials: 'RK' },
    { id: '3', name: 'Bilal', phone: '+91 9876543212', initials: 'BK' }
  ]);

  // Settings State
  const [settings, setSettings] = useState({
    shake: true,
    power: true,
    offline: false,
    shadow: true,
    autoSiren: true,
    sensitivity: 70
  });

  // Global SOS State
  const [sosState, setSosState] = useState<SOSState>(SOSState.IDLE);
  const [countdown, setCountdown] = useState(3);
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [isSirenActive, setIsSirenActive] = useState(false);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('safeher_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const addTimelineEvent = (message: string, type: 'info' | 'alert' | 'success' = 'info') => {
    const newEvent: TimelineEvent = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      message,
      type
    };
    setTimeline(prev => [newEvent, ...prev]);
  };

  const triggerFullSOS = () => {
    setSosState(SOSState.ACTIVE);
    if (settings.autoSiren) {
      setIsSirenActive(true);
      addTimelineEvent("Audio Siren Activated (Auto-Mode)", "alert");
    }
    addTimelineEvent("GPS Acquired: Sector 128, Noida", "success");
    addTimelineEvent("Emergency Alerts sent to all trusted contacts", "alert");
    addTimelineEvent("Cloud Video Recording Started", "info");
  };

  const handleSOSClick = () => {
    if (sosState === SOSState.IDLE) {
      setSosState(SOSState.COUNTDOWN);
      setCountdown(3);
      addTimelineEvent("SOS System Initiated", "alert");
    } else if (sosState === SOSState.COUNTDOWN || sosState === SOSState.ACTIVE) {
      if (timerRef.current) clearInterval(timerRef.current);
      setSosState(SOSState.IDLE);
      setIsSirenActive(false);
      addTimelineEvent(sosState === SOSState.COUNTDOWN ? "SOS Cancelled by user" : "Emergency Resolved - System Reset", "info");
    }
  };

  const triggerTargetedSOS = (contact: Contact) => {
    if (sosState === SOSState.ACTIVE) return;
    setSosState(SOSState.ACTIVE);
    if (settings.autoSiren) setIsSirenActive(true);
    addTimelineEvent(`Targeted SOS sent to ${contact.name}`, "alert");
    addTimelineEvent(`Live Location shared with ${contact.name}`, "success");
  };

  useEffect(() => {
    if (sosState === SOSState.COUNTDOWN) {
      timerRef.current = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            triggerFullSOS();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [sosState, settings.autoSiren]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('safeher_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('safeher_user');
    setIsSidebarOpen(false);
  };

  if (!user) {
    return <AuthPage onLogin={handleLogin} />;
  }

  const NavItem: React.FC<{ 
    id: typeof currentPage, 
    icon: React.ElementType, 
    label: string 
  }> = ({ id, icon: Icon, label }) => (
    <button
      onClick={() => {
        setCurrentPage(id);
        setIsSidebarOpen(false);
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full ${
        currentPage === id 
          ? 'bg-red-600/10 text-red-500 border border-red-600/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className={`min-h-screen flex bg-[#050505] text-gray-200 transition-colors duration-500 ${sosState === SOSState.ACTIVE ? 'bg-red-950/20' : ''}`}>
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-white/10 p-6 space-y-8 bg-black/40 backdrop-blur-md">
        <div className="flex items-center gap-2 text-white px-2">
          <div className="p-2 bg-red-600 rounded-lg shadow-lg shadow-red-600/20">
            <Shield size={24} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight">SafeHer</span>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem id="dashboard" icon={Home} label="Dashboard" />
          <NavItem id="contacts" icon={Users} label="Trusted Contacts" />
          <NavItem id="history" icon={History} label="Status Timeline" />
          <NavItem id="settings" icon={Settings} label="Tools & Privacy" />
        </nav>

        <div className="pt-6 border-t border-white/5">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-red-400 transition-colors w-full">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
          <div className="mt-8 px-4 text-[10px] uppercase font-bold tracking-widest text-gray-600">
            <p>Team FMBY</p>
            <p className="mt-1">JIIT Noida</p>
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Shield size={20} className="text-red-600" fill="currentColor" />
          <span className="font-bold">SafeHer</span>
        </div>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-gray-400">
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Drawer */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm lg:hidden p-6 animate-in fade-in slide-in-from-right duration-300">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-2">
              <Shield size={24} className="text-red-600" fill="currentColor" />
              <span className="text-xl font-bold">SafeHer</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-gray-400">
              <X size={28} />
            </button>
          </div>
          <nav className="space-y-4">
            <NavItem id="dashboard" icon={Home} label="Dashboard" />
            <NavItem id="contacts" icon={Users} label="Trusted Contacts" />
            <NavItem id="history" icon={History} label="Status Timeline" />
            <NavItem id="settings" icon={Settings} label="Tools & Privacy" />
          </nav>
          
          <div className="mt-auto pt-8 border-t border-white/10">
            <button 
              onClick={handleLogout} 
              className="flex items-center gap-3 px-4 py-4 text-red-400 font-bold w-full bg-red-400/10 rounded-xl"
            >
              <LogOut size={20} />
              <span>Sign Out</span>
            </button>
            <div className="mt-8 text-center text-[10px] uppercase font-bold tracking-widest text-gray-600">
              <p>Team FMBY • JIIT Noida</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-0 pt-16 lg:pt-0 overflow-y-auto max-h-screen">
        <div className="max-w-7xl mx-auto p-4 lg:p-8 pb-32 lg:pb-8">
          {currentPage === 'dashboard' && (
            <Dashboard 
              user={user} 
              contacts={contacts} 
              setContacts={setContacts} 
              sosState={sosState}
              countdown={countdown}
              isSirenActive={isSirenActive}
              setIsSirenActive={setIsSirenActive}
              handleSOSClick={handleSOSClick}
              triggerTargetedSOS={triggerTargetedSOS}
            />
          )}
          {currentPage === 'contacts' && <ContactsPage contacts={contacts} setContacts={setContacts} />}
          {currentPage === 'history' && <HistoryPage timeline={timeline} />}
          {currentPage === 'settings' && <SettingsPage settings={settings} setSettings={setSettings} />}
        </div>
      </main>

      {/* Bottom Nav - Mobile */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-t border-white/10 flex justify-around p-3">
        <button onClick={() => setCurrentPage('dashboard')} className={`p-2 transition-colors ${currentPage === 'dashboard' ? 'text-red-500' : 'text-gray-500'}`}>
          <Home size={24} />
        </button>
        <button onClick={() => setCurrentPage('contacts')} className={`p-2 transition-colors ${currentPage === 'contacts' ? 'text-red-500' : 'text-gray-500'}`}>
          <Users size={24} />
        </button>
        <button onClick={() => setCurrentPage('history')} className={`p-2 transition-colors ${currentPage === 'history' ? 'text-red-500' : 'text-gray-500'}`}>
          <History size={24} />
        </button>
        <button onClick={() => setCurrentPage('settings')} className={`p-2 transition-colors ${currentPage === 'settings' ? 'text-red-500' : 'text-gray-500'}`}>
          <Settings size={24} />
        </button>
      </nav>
    </div>
  );
};

export default App;
