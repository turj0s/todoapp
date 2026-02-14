
import React, { useState } from 'react';
import { List, Tag, ViewType, UserProfile } from '../types';
import { COLORS } from '../constants';

interface SidebarProps {
  isOpen: boolean;
  setOpen: (v: boolean) => void;
  currentView: ViewType;
  setCurrentView: (v: ViewType) => void;
  lists: List[];
  tags: Tag[];
  tasksCount: Record<string, number>;
  onAddList: (name: string, color: string) => void;
  onSignOut: () => void;
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  user: UserProfile;
}

interface NavItemProps {
  name: string;
  icon: React.ReactNode;
  count?: number;
  id: string;
  currentView: ViewType;
  setCurrentView: (v: ViewType) => void;
}

const NavItem: React.FC<NavItemProps> = ({ 
  name, 
  icon, 
  count, 
  id, 
  currentView, 
  setCurrentView 
}) => {
  const isActive = currentView === id;
  return (
    <div 
      onClick={() => setCurrentView(id)}
      className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${isActive ? 'bg-black text-white font-semibold' : 'text-gray-600 hover:bg-[#f8fafc]'}`}
    >
      <div className="flex items-center space-x-3">
        {icon}
        <span className="text-sm font-bold">{name}</span>
      </div>
      {count !== undefined && (
        <span className={`text-[10px] px-2 py-0.5 rounded-md font-black ${isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-700'}`}>{count}</span>
      )}
    </div>
  );
};

interface ListItemProps {
  list: List;
  currentView: ViewType;
  setCurrentView: (v: ViewType) => void;
  count: number;
}

const ListItem: React.FC<ListItemProps> = ({ 
  list, 
  currentView, 
  setCurrentView, 
  count 
}) => {
  const isActive = currentView === list.id;
  return (
    <div 
      onClick={() => setCurrentView(list.id)}
      className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${isActive ? 'bg-[#f1f5f9] text-black font-semibold' : 'text-gray-600 hover:bg-[#f8fafc]'}`}
    >
      <div className="flex items-center space-x-3">
        <div className="w-3 h-3 rounded-sm shadow-sm" style={{ backgroundColor: list.color }}></div>
        <span className="text-sm font-bold">{list.name}</span>
      </div>
      <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded-md text-gray-500 font-bold">{count}</span>
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, setOpen, currentView, setCurrentView, lists, tags, tasksCount, onAddList, onSignOut, searchQuery, setSearchQuery, user 
}) => {
  const [showAddList, setShowAddList] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [newListColor, setNewListColor] = useState(COLORS[0]);

  if (!isOpen) return null;

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-72 bg-[#f4f7fa] p-6 flex flex-col h-full overflow-y-auto no-scrollbar shadow-xl md:shadow-none md:relative">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#fbbf24] rounded-lg flex items-center justify-center shadow-sm">
            <div className="w-2 h-2 bg-black rounded-full"></div>
          </div>
          <h2 className="text-xl font-black tracking-tighter text-gray-900 leading-none">Organic<br/>Mind</h2>
        </div>
        <button onClick={() => setOpen(false)} className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-gray-400 hover:text-black">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>

      <div className="relative mb-8">
        <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </span>
        <input 
          type="text" 
          placeholder="Search tasks..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#fbbf24] transition-all text-sm font-medium"
        />
      </div>

      <div className="space-y-1 mb-8">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-3 mb-2">Navigation</p>
        <NavItem id="Upcoming" name="Upcoming" count={tasksCount.Upcoming} currentView={currentView} setCurrentView={setCurrentView} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>} />
        <NavItem id="Today" name="Today" count={tasksCount.Today} currentView={currentView} setCurrentView={setCurrentView} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>} />
        <NavItem id="Calendar" name="Calendar" currentView={currentView} setCurrentView={setCurrentView} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} />
        <NavItem id="Sticky Wall" name="Sticky Wall" currentView={currentView} setCurrentView={setCurrentView} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>} />
      </div>

      <div className="space-y-1 mb-8">
        <div className="h-[1px] bg-gray-200 mx-3 mb-4"></div>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-3 mb-2">My Lists</p>
        {lists.map(l => (
          <ListItem 
            key={l.id} 
            list={l} 
            currentView={currentView} 
            setCurrentView={setCurrentView} 
            count={tasksCount[l.id] || 0} 
          />
        ))}
        
        {showAddList ? (
          <div className="p-3 bg-white rounded-xl shadow-sm space-y-3 mt-2">
            <input 
              autoFocus
              className="w-full text-sm border-b border-gray-100 focus:outline-none focus:border-yellow-400 py-1" 
              placeholder="List Name" 
              value={newListName}
              onChange={e => setNewListName(e.target.value)}
              onKeyDown={e => {
                if(e.key === 'Enter' && newListName) {
                  onAddList(newListName, newListColor);
                  setNewListName('');
                  setShowAddList(false);
                }
              }}
            />
            <div className="flex flex-wrap gap-2">
              {COLORS.map(c => (
                <div 
                  key={c} 
                  onClick={() => setNewListColor(c)}
                  className={`w-4 h-4 rounded-sm cursor-pointer border-2 ${newListColor === c ? 'border-gray-800' : 'border-transparent'}`} 
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div 
            onClick={() => setShowAddList(true)}
            className="flex items-center space-x-3 p-3 rounded-xl cursor-pointer text-gray-400 hover:bg-[#f8fafc] group"
          >
            <svg className="w-5 h-5 group-hover:text-yellow-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            <span className="text-sm font-bold">Add New List</span>
          </div>
        )}
      </div>

      <div className="mt-auto space-y-1 pt-6 border-t border-gray-200">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-3 mb-4">Account</p>
        
        <div 
          onClick={() => setCurrentView('Profile')}
          className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all ${currentView === 'Profile' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shadow-sm ${currentView === 'Profile' ? 'bg-yellow-400 text-black' : 'bg-gray-200'}`}>
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-black truncate">{user.name}</p>
            <p className="text-[10px] opacity-50 truncate">{user.email}</p>
          </div>
        </div>

        <div 
          onClick={() => setCurrentView('Settings')}
          className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all ${currentView === 'Settings' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          <span className="text-sm font-bold">Settings</span>
        </div>
        
        <div 
          onClick={onSignOut}
          className="flex items-center space-x-3 p-3 rounded-xl cursor-pointer text-gray-600 hover:bg-[#fee2e2] hover:text-red-600 transition-colors group"
        >
          <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          <span className="text-sm font-bold">Sign out</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
