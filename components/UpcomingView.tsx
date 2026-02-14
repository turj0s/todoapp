
import React, { useMemo, useState } from 'react';
import { Task, List } from '../types';

interface UpcomingViewProps {
  tasks: Task[];
  lists: List[];
  onAddTask: (title: string, listId?: string, date?: string) => void;
  onSelectTask: (id: string) => void;
  onToggleTask: (id: string) => void;
}

const UpcomingView: React.FC<UpcomingViewProps> = ({ tasks, lists, onAddTask, onSelectTask, onToggleTask }) => {
  const [newTasks, setNewTasks] = useState<Record<string, string>>({});

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = today.toISOString().split('T')[0];

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);
  const nextWeekStr = nextWeek.toISOString().split('T')[0];

  const sections = useMemo(() => {
    return [
      { 
        id: 'today',
        name: 'Today', 
        date: todayStr,
        tasks: tasks.filter(t => t.dueDate === todayStr), 
        colSpan: 'col-span-12' 
      },
      { 
        id: 'tomorrow',
        name: 'Tomorrow', 
        date: tomorrowStr,
        tasks: tasks.filter(t => t.dueDate === tomorrowStr), 
        colSpan: 'col-span-12 md:col-span-6' 
      },
      { 
        id: 'this-week',
        name: 'This Week', 
        date: 'future',
        tasks: tasks.filter(t => t.dueDate > tomorrowStr && t.dueDate <= nextWeekStr), 
        colSpan: 'col-span-12 md:col-span-6' 
      }
    ];
  }, [tasks, todayStr, tomorrowStr, nextWeekStr]);

  const handleQuickAdd = (sectionId: string, date: string) => {
    const title = newTasks[sectionId];
    if (title && title.trim()) {
      // If "future", we might default to 2 days from now for "This Week"
      const targetDate = date === 'future' ? 
        new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : 
        date;
      
      onAddTask(title, undefined, targetDate);
      setNewTasks({ ...newTasks, [sectionId]: '' });
    }
  };

  return (
    <div className="animate-fade-in space-y-12 pb-12">
      <div className="flex items-center space-x-4 mb-8">
        <h1 className="text-5xl font-bold">Upcoming</h1>
        <div className="bg-white px-5 py-2 rounded-2xl border border-gray-100 shadow-sm text-3xl font-semibold text-gray-800">
          {tasks.filter(t => t.dueDate >= todayStr).length}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {sections.map(section => (
          <div key={section.id} className={`${section.colSpan} space-y-6 flex flex-col`}>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center gap-3 text-gray-900">
                {section.name}
                <span className="text-sm font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                  {section.tasks.length}
                </span>
              </h2>
            </div>
            
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex-1 flex flex-col min-h-[250px] hover:shadow-md transition-shadow">
               {/* Quick Add Bar */}
               <div className="flex items-center px-6 py-4 border-b border-gray-50 bg-gray-50/30 group">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-300 group-hover:text-[#fbbf24] shadow-sm transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
                </div>
                <input 
                  type="text" 
                  placeholder={`Add task for ${section.name.toLowerCase()}...`} 
                  className="flex-1 ml-4 bg-transparent focus:outline-none placeholder-gray-400 font-semibold text-sm"
                  value={newTasks[section.id] || ''}
                  onChange={e => setNewTasks({ ...newTasks, [section.id]: e.target.value })}
                  onKeyDown={e => {
                    if (e.key === 'Enter') handleQuickAdd(section.id, section.date);
                  }}
                />
              </div>

              {/* Task List */}
              <div className="divide-y divide-gray-50 flex-1">
                {section.tasks.length > 0 ? (
                  section.tasks.map(task => {
                    const list = lists.find(l => l.id === task.listId);
                    return (
                      <div 
                        key={task.id} 
                        className={`group flex flex-col px-6 py-5 hover:bg-gray-50/50 cursor-pointer transition-all ${task.completed ? 'opacity-60' : ''}`}
                        onClick={() => onSelectTask(task.id)}
                      >
                        <div className="flex items-center">
                          <div 
                            className="relative flex items-center"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleTask(task.id);
                            }}
                          >
                            <input 
                              type="checkbox" 
                              readOnly
                              checked={task.completed} 
                              className={`w-6 h-6 rounded-lg border-2 border-gray-200 text-[#fbbf24] focus:ring-[#fbbf24] transition-all cursor-pointer ${task.completed ? 'pop-effect bg-[#fbbf24] border-[#fbbf24]' : 'bg-white'}`}
                            />
                            {task.completed && (
                              <svg className="absolute w-4 h-4 text-white left-1 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
                            )}
                          </div>
                          
                          <div className="flex-1 ml-4 min-w-0">
                            <span className={`block font-bold text-sm truncate transition-all ${task.completed ? 'text-gray-400 animate-strike' : 'text-gray-800'}`}>
                              {task.title}
                            </span>
                            <div className="flex items-center gap-3 mt-1.5">
                              {list && (
                                <div className="flex items-center space-x-1.5">
                                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: list.color }}></div>
                                  <span className="text-[10px] font-black uppercase tracking-wider" style={{ color: list.color }}>{list.name}</span>
                                </div>
                              )}
                              {task.subtasks.length > 0 && (
                                <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                                  {task.subtasks.filter(s => s.completed).length}/{task.subtasks.length}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <svg className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 px-6 text-center opacity-20 group-hover:opacity-40 transition-opacity">
                    <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                    <p className="text-xs font-black uppercase tracking-tighter">Everything clear</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingView;
