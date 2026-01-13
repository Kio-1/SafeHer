
import React from 'react';
import { History, Calendar, Clock, MapPin, AlertTriangle, Activity } from 'lucide-react';
import { TimelineEvent } from '../types';

interface HistoryPageProps {
  timeline: TimelineEvent[];
}

const HistoryPage: React.FC<HistoryPageProps> = ({ timeline }) => {
  const mockHistory = [
    { id: 1, date: 'Oct 24, 2023', time: '22:15', location: 'JIIT Sec 128', type: 'Shake Trigger', severity: 'High' },
    { id: 2, date: 'Oct 15, 2023', time: '19:40', location: 'Okhla Bird Sanctuary', type: 'Manual SOS', severity: 'Critical' },
    { id: 3, date: 'Oct 02, 2023', time: '14:20', location: 'Indirapuram', type: 'Test Alert', severity: 'Low' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Safety Logs & Timeline</h1>
          <p className="text-gray-400">Review real-time status updates and historical incident reports.</p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all">Download Report</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Live Timeline Section */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-500 ml-2 flex items-center gap-2">
            <Activity size={14} className="text-red-500" /> Live Status Timeline
          </h2>
          <div className="glass-card p-8 min-h-[500px] relative">
            <div className="absolute left-[2.25rem] top-8 bottom-8 w-px bg-white/10"></div>
            
            {timeline.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-40 py-20">
                <Activity size={48} className="mb-4 text-gray-600" />
                <p className="text-sm font-medium">No live alerts active</p>
                <p className="text-xs">Start an SOS to see real-time updates here</p>
              </div>
            ) : (
              <div className="space-y-8 relative z-10">
                {timeline.map((event) => (
                  <div key={event.id} className="flex gap-6 animate-in slide-in-from-left duration-300">
                    <div className={`w-6 h-6 rounded-full border-4 border-black shrink-0 relative z-10 ${
                      event.type === 'alert' ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 
                      event.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 font-mono">
                          {event.timestamp}
                        </span>
                        <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded border ${
                            event.type === 'alert' ? 'border-red-500/30 text-red-500 bg-red-500/5' : 
                            'border-white/10 text-gray-400 bg-white/5'
                        }`}>
                            {event.type}
                        </span>
                      </div>
                      <p className={`text-sm leading-relaxed ${event.type === 'alert' ? 'text-red-400 font-bold' : 'text-gray-300 font-medium'}`}>
                        {event.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* History Table Section */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-500 ml-2 flex items-center gap-2">
            <History size={14} className="text-red-500" /> Historical Incidents
          </h2>
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-500">Event</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-500">Location</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-500">Severity</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-500">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {mockHistory.map(item => (
                    <tr key={item.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-white/5 rounded-xl group-hover:bg-red-600/10 transition-colors"><Calendar size={14} className="text-gray-500 group-hover:text-red-500" /></div>
                          <div>
                            <div className="font-bold text-sm">{item.date}</div>
                            <div className="text-[10px] text-gray-500 font-mono tracking-tighter uppercase">{item.time} • {item.type}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-2 text-gray-400">
                          <MapPin size={14} className="text-red-500/50" />
                          <span className="text-xs font-medium">{item.location}</span>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <span className={`px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest ${
                          item.severity === 'Critical' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                          item.severity === 'High' ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' :
                          'bg-green-500/10 text-green-500 border border-green-500/20'
                        }`}>
                          {item.severity}
                        </span>
                      </td>
                      <td className="px-6 py-6">
                        <button className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-red-500 transition-colors">Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-6 bg-red-600/5 border border-red-600/10 rounded-2xl flex gap-4">
             <AlertTriangle size={20} className="text-red-500 shrink-0" />
             <p className="text-xs text-gray-500 leading-relaxed">
               All logs are end-to-end encrypted and stored in JIIT's private security cloud. Access is restricted to authorized personnel and emergency contacts only.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
