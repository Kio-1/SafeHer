
import React from 'react';
import { Smartphone, Zap, EyeOff, Radio, Volume2 } from 'lucide-react';

interface SettingsPageProps {
  settings: {
    shake: boolean;
    power: boolean;
    offline: boolean;
    shadow: boolean;
    autoSiren: boolean;
    sensitivity: number;
  };
  setSettings: React.Dispatch<React.SetStateAction<{
    shake: boolean;
    power: boolean;
    offline: boolean;
    shadow: boolean;
    autoSiren: boolean;
    sensitivity: number;
  }>>;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ settings, setSettings }) => {
  const SettingToggle: React.FC<{ 
    id: keyof typeof settings, 
    title: string, 
    desc: string, 
    icon: React.ElementType 
  }> = ({ id, title, desc, icon: Icon }) => (
    <div className="flex items-center justify-between p-6 glass-card border-none bg-white/[0.02] hover:bg-white/[0.04] transition-all">
      <div className="flex gap-4">
        <div className="p-3 bg-red-600/10 rounded-2xl h-fit border border-red-600/20">
          <Icon size={24} className="text-red-500" />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-1">{title}</h3>
          <p className="text-sm text-gray-500 max-w-sm">{desc}</p>
        </div>
      </div>
      <button 
        onClick={() => setSettings(prev => ({ ...prev, [id]: !prev[id] }))}
        className={`w-14 h-8 rounded-full transition-all relative ${settings[id] ? 'bg-red-600 shadow-[0_0_10px_rgba(239,68,68,0.3)]' : 'bg-gray-800'}`}
      >
        <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all shadow-md ${settings[id] ? 'left-7' : 'left-1'}`}></div>
      </button>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold mb-2">Tools & Privacy</h1>
        <p className="text-gray-400">Manage system behaviors and stealth preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-500 ml-2">Hardware Triggers</h2>
          <SettingToggle 
            id="shake" 
            icon={Smartphone} 
            title="Shake Detection" 
            desc="Trigger SOS by shaking your device (Simulation ready)." 
          />
          <SettingToggle 
            id="power" 
            icon={Zap} 
            title="Power Trigger" 
            desc="Press power 5 times for silent emergency signal." 
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-500 ml-2">Privacy & Siren</h2>
          <SettingToggle 
            id="autoSiren" 
            icon={Volume2} 
            title="Auto-Siren on SOS" 
            desc="Activate 120dB siren automatically when SOS is triggered." 
          />
          <SettingToggle 
            id="shadow" 
            icon={EyeOff} 
            title="Shadow Mode" 
            desc="Enable stealth mode to mask SOS activity on screen." 
          />
        </div>
      </div>

      <div className="glass-card p-8">
        <div className="flex items-center gap-3 mb-8">
          <Smartphone size={20} className="text-red-500" />
          <h3 className="font-bold uppercase tracking-widest text-xs">Trigger Sensitivity</h3>
        </div>
        <input 
          type="range" 
          value={settings.sensitivity}
          onChange={e => setSettings({...settings, sensitivity: parseInt(e.target.value)})}
          className="w-full accent-red-600 h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between mt-4 text-[10px] uppercase font-black tracking-widest text-gray-600">
          <span>Low</span>
          <span>Medium ({settings.sensitivity}%)</span>
          <span>Maximum</span>
        </div>
      </div>
      
      <div className="p-6 bg-blue-600/5 border border-blue-600/10 rounded-2xl flex gap-4">
        <Radio size={24} className="text-blue-500 shrink-0" />
        <div>
           <h4 className="font-bold text-sm text-blue-400 mb-1">Offline Resilience</h4>
           <p className="text-xs text-gray-500 leading-relaxed">
             SafeHer uses carrier-grade SMS protocols as a fallback if mobile data is lost, ensuring your alerts always reach your emergency circle.
           </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
