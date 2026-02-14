
import React, { useState } from 'react';

const SettingsView: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [emailUpdates, setEmailUpdates] = useState(false);

  const Toggle = ({ active, onToggle, label }: any) => (
    <div className="flex items-center justify-between py-6 group">
      <div className="space-y-1">
        <p className="font-bold text-gray-800">{label}</p>
        <p className="text-xs text-gray-400 font-medium">Configure how this feature behaves.</p>
      </div>
      <button 
        onClick={() => onToggle(!active)}
        className={`w-14 h-8 rounded-full transition-all duration-300 relative ${active ? 'bg-yellow-400' : 'bg-gray-200'}`}
      >
        <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${active ? 'left-7' : 'left-1'}`}></div>
      </button>
    </div>
  );

  return (
    <div className="animate-fade-in max-w-4xl mx-auto pb-12">
      <h1 className="text-5xl font-black mb-12 tracking-tight">Settings</h1>

      <div className="space-y-8">
        <div className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">General Preferences</p>
          <div className="divide-y divide-gray-50">
            <Toggle label="Push Notifications" active={notifications} onToggle={setNotifications} />
            <Toggle label="Email Updates" active={emailUpdates} onToggle={setEmailUpdates} />
            <Toggle label="Dark Mode (Experimental)" active={darkMode} onToggle={setDarkMode} />
          </div>
        </div>

        <div className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">Security & Privacy</p>
          <div className="divide-y divide-gray-50">
             <div className="flex items-center justify-between py-6">
               <div>
                 <p className="font-bold text-gray-800">Change Password</p>
                 <p className="text-xs text-gray-400 font-medium">Update your account credentials.</p>
               </div>
               <button className="px-6 py-2 border border-gray-200 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gray-50 transition-colors">Manage</button>
             </div>
             <div className="flex items-center justify-between py-6">
               <div>
                 <p className="font-bold text-red-500">Delete Account</p>
                 <p className="text-xs text-gray-400 font-medium">Permanently remove all your data.</p>
               </div>
               <button className="px-6 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-100 transition-colors">Delete</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
