
import React, { useState, useMemo, useEffect } from 'react';
import Sidebar from './Sidebar';
import TaskListView from './TaskListView';
import UpcomingView from './UpcomingView';
import StickyWallView from './StickyWallView';
import CalendarView from './CalendarView';
import TaskDetailView from './TaskDetailView';
import ProfileView from './ProfileView';
import SettingsView from './SettingsView';
import { Task, List, Tag, StickyNote, ViewType, UserProfile } from '../types';
import { INITIAL_TASKS, INITIAL_LISTS, INITIAL_TAGS, INITIAL_NOTES, COLORS } from '../constants';

interface DashboardProps {
  user: any;
  onSignOut: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user: initialUser, onSignOut }) => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [lists, setLists] = useState<List[]>(INITIAL_LISTS);
  const [tags, setTags] = useState<Tag[]>(INITIAL_TAGS);
  const [notes, setNotes] = useState<StickyNote[]>(INITIAL_NOTES);
  const [user, setUser] = useState<UserProfile>({
    name: initialUser?.name || 'Guest User',
    email: initialUser?.email || 'guest@organic.mind',
    bio: 'Doing big things with Organic Mind.'
  });
  
  // Track the current date string globally
  const [todayStr, setTodayStr] = useState(() => new Date().toISOString().split('T')[0]);
  
  const [currentView, setCurrentView] = useState<ViewType>('Today');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Automatic date rollover check
  useEffect(() => {
    const checkDate = () => {
      const nowStr = new Date().toISOString().split('T')[0];
      if (nowStr !== todayStr) {
        setTodayStr(nowStr);
      }
    };

    const interval = setInterval(checkDate, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [todayStr]);

  const selectedTask = useMemo(() => 
    tasks.find(t => t.id === selectedTaskId), 
  [tasks, selectedTaskId]);

  const filteredTasks = useMemo(() => {
    let base = tasks;
    if (searchQuery) {
      base = base.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    if (currentView === 'Today') {
      return base.filter(t => t.dueDate === todayStr); 
    }
    if (currentView === 'Upcoming') {
      return base.filter(t => t.dueDate >= todayStr); 
    }
    
    const list = lists.find(l => l.name === currentView || l.id === currentView);
    if (list) {
      return base.filter(t => t.listId === list.id);
    }
    return base;
  }, [tasks, currentView, lists, searchQuery, todayStr]);

  const addTask = (title: string, listId?: string, date?: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description: '',
      listId: listId || (lists.find(l => l.id === currentView)?.id || lists[0]?.id || 'personal'),
      dueDate: date || todayStr,
      tags: [],
      subtasks: [],
      completed: false
    };
    setTasks([...tasks, newTask]);
    setSelectedTaskId(newTask.id);
  };

  const updateTask = (updatedTask: Task) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
    setSelectedTaskId(null);
  };

  const toggleTaskCompleted = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addList = (name: string, color: string) => {
    setLists([...lists, { id: name.toLowerCase().replace(/\s+/g, '-'), name, color }]);
  };

  const updateNote = (updatedNote: StickyNote) => {
    setNotes(notes.map(n => n.id === updatedNote.id ? updatedNote : n));
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const addNote = () => {
    const newNote: StickyNote = {
      id: Date.now().toString(),
      title: 'New Note',
      content: '',
      color: COLORS[Math.floor(Math.random() * COLORS.length)] + '40'
    };
    setNotes([...notes, newNote]);
  };

  return (
    <div className="flex h-screen bg-[#f9fafb] overflow-hidden">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setOpen={setSidebarOpen} 
        currentView={currentView}
        setCurrentView={setCurrentView}
        lists={lists}
        tags={tags}
        tasksCount={{
          Upcoming: tasks.filter(t => t.dueDate >= todayStr).length,
          Today: tasks.filter(t => t.dueDate === todayStr).length,
          ...lists.reduce((acc, l) => ({ ...acc, [l.id]: tasks.filter(t => t.listId === l.id).length }), {})
        }}
        onAddList={addList}
        onSignOut={onSignOut}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        user={user}
      />

      <main className="flex-1 flex flex-col transition-all duration-300 overflow-y-auto no-scrollbar relative bg-[#f8fafc]">
        {/* Compact Header when sidebar is closed */}
        {!isSidebarOpen && (
          <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between shadow-sm animate-fade-in">
            <div className="flex items-center gap-6">
              <button 
                onClick={() => setSidebarOpen(true)} 
                className="p-2.5 hover:bg-gray-100 rounded-xl transition-all transform active:scale-95 text-gray-800"
              >
                 <MenuIcon />
              </button>
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 bg-[#fbbf24] rounded-lg flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                </div>
                <h2 className="text-lg font-black tracking-tight text-gray-900 uppercase">Organic Mind</h2>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div 
                onClick={() => setCurrentView('Profile')}
                className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center font-black text-xs cursor-pointer shadow-sm hover:scale-110 transition-transform"
              >
                {user.name.charAt(0)}
              </div>
            </div>
          </header>
        )}

        <div className={`p-4 md:p-8 max-w-7xl mx-auto w-full min-h-full flex flex-col ${!isSidebarOpen ? 'pt-6' : ''}`}>
           <div className="flex-1">
             {currentView === 'Upcoming' ? (
               <UpcomingView 
                 tasks={tasks} 
                 lists={lists} 
                 onAddTask={addTask} 
                 onSelectTask={setSelectedTaskId} 
                 onToggleTask={toggleTaskCompleted}
               />
             ) : currentView === 'Sticky Wall' ? (
               <StickyWallView 
                 notes={notes} 
                 onAddNote={addNote}
                 onUpdateNote={updateNote}
                 onDeleteNote={deleteNote}
               />
             ) : currentView === 'Calendar' ? (
               <CalendarView 
                 tasks={tasks} 
                 onSelectTask={setSelectedTaskId} 
                 onAddTask={(date) => addTask('New Task', undefined, date)}
               />
             ) : currentView === 'Profile' ? (
               <ProfileView user={user} onUpdate={setUser} />
             ) : currentView === 'Settings' ? (
               <SettingsView />
             ) : (
               <TaskListView 
                 viewName={currentView === 'Today' ? 'Today' : (lists.find(l => l.id === currentView)?.name || 'Tasks')} 
                 tasks={filteredTasks} 
                 onAddTask={addTask} 
                 onSelectTask={setSelectedTaskId}
                 onToggleTask={toggleTaskCompleted}
                 lists={lists}
               />
             )}
           </div>
        </div>
      </main>

      {selectedTask && (
        <TaskDetailView 
          task={selectedTask}
          lists={lists}
          tags={tags}
          onClose={() => setSelectedTaskId(null)}
          onUpdate={updateTask}
          onDelete={() => deleteTask(selectedTask.id)}
        />
      )}
    </div>
  );
};

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" /></svg>
);

export default Dashboard;
