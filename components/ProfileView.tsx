
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface ProfileViewProps {
  user: UserProfile;
  onUpdate: (updated: UserProfile) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState<UserProfile>(user);
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="animate-fade-in max-w-4xl mx-auto pb-12">
      <h1 className="text-5xl font-black mb-12 tracking-tight">Profile</h1>
      
      <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
        <div className="h-48 bg-gradient-to-r from-[#fbbf24] to-[#f87171] relative">
          <div className="absolute -bottom-16 left-12">
            <div className="w-32 h-32 rounded-[2rem] bg-white p-2 shadow-2xl border border-gray-100">
              <div className="w-full h-full rounded-[1.5rem] bg-gray-100 flex items-center justify-center overflow-hidden">
                <span className="text-4xl font-black text-gray-300">
                  {formData.name.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-24 pb-12 px-12">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Display Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-4 focus:ring-yellow-400/10 transition-all font-bold text-lg"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Email Address</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-4 focus:ring-yellow-400/10 transition-all font-bold text-lg"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Bio</label>
              <textarea 
                value={formData.bio || ''}
                onChange={e => setFormData({...formData, bio: e.target.value})}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-4 focus:ring-yellow-400/10 transition-all font-medium h-32 resize-none"
                placeholder="Tell us about yourself..."
              />
            </div>
            
            <div className="md:col-span-2 flex items-center justify-between pt-6">
              <button 
                type="submit"
                className="bg-black text-white font-black px-12 py-4 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/10"
              >
                Save Changes
              </button>
              {isSaved && (
                <span className="text-green-500 font-bold flex items-center gap-2 animate-bounce">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  Profile updated!
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
