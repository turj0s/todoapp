
import React, { useState } from 'react';
import { Task, List } from '../types';

interface TaskListViewProps {
  viewName: string;
  tasks: Task[];
  onAddTask: (title: string) => void;
  onSelectTask: (id: string) => void;
  onToggleTask: (id: string) => void;
  lists: List[];
}

const TaskListView: React.FC<TaskListViewProps> = ({ viewName, tasks, onAddTask, onSelectTask, onToggleTask, lists }) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAdd = () => {
    if (newTaskTitle.trim()) {
      onAddTask(newTaskTitle);
      setNewTaskTitle('');
    }
  };

  return (
    <div className="animate-fade-in pb-12">
      <div className="flex items-center space-x-4 mb-10">
        <h1 className="text-5xl font-bold tracking-tight">{viewName}</h1>
        <div className="bg-white px-5 py-2 rounded-2xl border border-gray-100 shadow-sm text-3xl font-bold text-gray-800">
          {tasks.length}
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-6 hover:shadow-md transition-shadow">
        <div className="flex items-center px-8 py-6 border-b border-gray-50 bg-gray-50/20 group">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-300 group-hover:text-[#fbbf24] shadow-sm transition-colors cursor-pointer" onClick={handleAdd}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
          </div>
          <input 
            type="text" 
            placeholder="Write a new task..." 
            className="flex-1 ml-6 focus:outline-none placeholder-gray-400 font-bold text-lg bg-transparent"
            value={newTaskTitle}
            onChange={e => setNewTaskTitle(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
          />
        </div>

        <div className="divide-y divide-gray-50">
          {tasks.length > 0 ? (
            tasks.map(task => {
              const list = lists.find(l => l.id === task.listId);
              return (
                <div 
                  key={task.id} 
                  className={`group flex flex-col px-8 py-6 hover:bg-gray-50/50 cursor-pointer transition-all ${task.completed ? 'opacity-60' : ''}`}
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
                    
                    <span className={`flex-1 ml-6 font-bold text-lg transition-all ${task.completed ? 'text-gray-400 animate-strike' : 'text-gray-800'}`}>
                      {task.title}
                    </span>
                    
                    <svg className="w-6 h-6 text-gray-200 group-hover:text-gray-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                  </div>
                  
                  {/* Meta info row */}
                  {(task.dueDate || task.subtasks.length > 0 || list) && (
                    <div className="flex items-center flex-wrap gap-4 mt-4 ml-12">
                      {task.dueDate && (
                        <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-xl border border-gray-200/50">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                          <span>{task.dueDate === new Date().toISOString().split('T')[0] ? 'Today' : task.dueDate}</span>
                        </div>
                      )}
                      {task.subtasks.length > 0 && (
                        <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-xl border border-gray-200/50">
                          <span className="bg-white w-5 h-5 rounded-md flex items-center justify-center font-black text-[10px] shadow-sm text-gray-800">{task.subtasks.filter(s => s.completed).length}/{task.subtasks.length}</span>
                          <span className="uppercase tracking-tighter">Subtasks</span>
                        </div>
                      )}
                      {list && (
                        <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 bg-white border rounded-xl shadow-sm" style={{ color: list.color, borderColor: `${list.color}20` }}>
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: list.color }}></div>
                          <span>{list.name}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-center px-6">
               <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                 <svg className="w-12 h-12 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               </div>
               <h3 className="text-xl font-bold text-gray-400">All caught up!</h3>
               <p className="text-gray-400 mt-2">No tasks in this view. Use the bar above to add one.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskListView;
