
import React, { useState } from 'react';
import { Users, Plus, Phone, Trash2, ShieldAlert, Check, X } from 'lucide-react';
import { Contact } from '../types';

interface ContactsPageProps {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
}

const ContactsPage: React.FC<ContactsPageProps> = ({ contacts, setContacts }) => {
  const [testAlertId, setTestAlertId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', phone: '' });

  const deleteContact = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const handleTestAlert = (id: string) => {
    setTestAlertId(id);
    setTimeout(() => setTestAlertId(null), 3000);
  };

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
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2">Trusted Contacts</h1>
          <p className="text-gray-400">These people will be alerted instantly when you trigger an SOS.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="hidden lg:flex items-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-red-600/20"
        >
          <Plus size={20} />
          <span>Add New</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contacts.map(contact => (
          <div key={contact.id} className="glass-card p-6 flex flex-col gap-6 group hover:border-red-600/30 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 text-xl font-black">
                {contact.initials}
              </div>
              <div>
                <h3 className="text-lg font-bold">{contact.name}</h3>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Phone size={14} />
                  <span>{contact.phone}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleTestAlert(contact.id)}
                className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase transition-all ${
                  testAlertId === contact.id 
                    ? 'bg-green-600/20 text-green-500 border border-green-600/30' 
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                {testAlertId === contact.id ? <Check size={14} /> : <ShieldAlert size={14} />}
                {testAlertId === contact.id ? 'Sent' : 'Test Alert'}
              </button>
              <button 
                onClick={() => deleteContact(contact.id)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase bg-white/5 text-gray-500 hover:text-red-500 hover:bg-red-500/10 border border-transparent transition-all"
              >
                <Trash2 size={14} />
                Remove
              </button>
            </div>
          </div>
        ))}

        <button 
          onClick={() => setShowAddModal(true)}
          className="glass-card p-6 border-dashed border-2 border-white/10 flex flex-col items-center justify-center gap-4 text-gray-500 hover:text-white hover:border-white/20 transition-all min-h-[180px]"
        >
          <div className="p-4 rounded-full bg-white/5">
            <Plus size={32} />
          </div>
          <span className="font-bold uppercase tracking-widest text-xs">Add Emergency Contact</span>
        </button>
      </div>

      <div className="bg-blue-600/5 border border-blue-600/10 rounded-2xl p-6">
        <h4 className="font-bold text-blue-400 mb-2">How it works</h4>
        <ul className="text-sm text-gray-400 space-y-3 list-disc pl-5">
          <li>Contacts receive an automated SMS with your live GPS location.</li>
          <li>A phone call will be initiated to your primary contact if enabled in settings.</li>
          <li>They can view your real-time path for up to 60 minutes after trigger.</li>
        </ul>
      </div>

      {/* Add Contact Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="glass-card p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200 border-red-600/20">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Add Trusted Contact</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <form onSubmit={handleAddContact} className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                <input 
                  autoFocus 
                  required 
                  type="text" 
                  value={newContact.name} 
                  onChange={e => setNewContact({...newContact, name: e.target.value})} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" 
                  placeholder="e.g. John Doe" 
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Mobile Number</label>
                <input 
                  required 
                  type="tel" 
                  value={newContact.phone} 
                  onChange={e => setNewContact({...newContact, phone: e.target.value})} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" 
                  placeholder="+91 00000 00000" 
                />
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-gray-500 font-bold hover:bg-white/5 transition-colors uppercase text-xs">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20 uppercase text-xs">Add Contact</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactsPage;
