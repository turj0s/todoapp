
import React, { useState, useEffect } from 'react';
import { Task, List, Tag, Subtask } from '../types';

interface TaskDetailViewProps {
  task: Task;
  lists: List[];
  tags: Tag[];
  onClose: () => void;
  onUpdate: (task: Task) => void;
  onDelete: () => void;
}

const TaskDetailView: React.FC<TaskDetailViewProps> = ({ task, lists, tags, onClose, onUpdate, onDelete }) => {
  const [localTask, setLocalTask] = useState<Task>({ ...task });
  const [newSubtask, setNewSubtask] = useState('');

  useEffect(() => {
    setLocalTask({ ...task });
  }, [task]);

  const handleUpdate = (updates: Partial<Task>) => {
    const updated = { ...localTask, ...updates };
    setLocalTask(updated);
  };

  const handleSave = () => {
    onUpdate(localTask);
    onClose();
  };

  const addSubtask = () => {
    if (newSubtask.trim()) {
      const updatedSubtasks = [
        ...localTask.subtasks,
        { id: Date.now().toString(), title: newSubtask, completed: false }
      ];
      handleUpdate({ subtasks: updatedSubtasks });
      setNewSubtask('');
    }
  };

  const toggleSubtask = (id: string) => {
    const updatedSubtasks = localTask.subtasks.map(s => 
      s.id === id ? { ...s, completed: !s.completed } : s
    );
    handleUpdate({ subtasks: updatedSubtasks });
  };

  return (
    <div className="fixed inset-y-0 right-0 z-[60] w-full md:w-[450px] bg-white shadow-2xl flex flex-col animate-slide-in-right border-l border-gray-100">
      <div className="p-8 flex-1 overflow-y-auto no-scrollbar">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Task:</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="space-y-8">
          <input 
            type="text" 
            value={localTask.title}
            onChange={e => handleUpdate({ title: e.target.value })}
            className="w-full text-lg bg-gray-50 border border-transparent focus:border-gray-200 rounded-xl px-4 py-3 outline-none font-medium"
            placeholder="Task title"
          />

          <textarea 
            value={localTask.description}
            onChange={e => handleUpdate({ description: e.target.value })}
            className="w-full h-32 bg-gray-50 border border-transparent focus:border-gray-200 rounded-xl px-4 py-3 outline-none resize-none"
            placeholder="Description"
          />

          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">List</span>
              <select 
                value={localTask.listId}
                onChange={e => handleUpdate({ listId: e.target.value })}
                className="bg-gray-100 border-none rounded-lg px-3 py-1 text-gray-800 outline-none cursor-pointer"
              >
                {lists.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Due date</span>
              <input 
                type="date" 
                value={localTask.dueDate}
                onChange={e => handleUpdate({ dueDate: e.target.value })}
                className="bg-gray-100 border-none rounded-lg px-3 py-1 text-gray-800 outline-none cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Tags</span>
              <div className="flex flex-wrap gap-2 justify-end">
                {localTask.tags.map(tagId => {
                  const tag = tags.find(t => t.id === tagId);
                  return (
                    <span key={tagId} className="px-3 py-1 rounded-md bg-[#ccfbf1] text-xs font-semibold">
                      {tag?.name || tagId}
                    </span>
                  );
                })}
                <button className="px-3 py-1 rounded-md bg-gray-100 text-xs font-bold text-gray-500 hover:bg-gray-200 transition-colors">+ Add Tag</button>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="text-2xl font-bold">Subtasks:</h3>
            <div 
              onClick={() => {}} 
              className="flex items-center bg-gray-50 rounded-xl px-4 py-3 border border-dashed border-gray-300 group cursor-text"
            >
              <svg className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              <input 
                type="text" 
                placeholder="Add New Subtask" 
                className="flex-1 ml-4 bg-transparent outline-none font-medium text-sm"
                value={newSubtask}
                onChange={e => setNewSubtask(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addSubtask()}
              />
            </div>

            <div className="divide-y divide-gray-50">
              {localTask.subtasks.map(sub => (
                <div key={sub.id} className="flex items-center py-4 group">
                  <input 
                    type="checkbox" 
                    checked={sub.completed}
                    onChange={() => toggleSubtask(sub.id)}
                    className="w-5 h-5 rounded-md border-gray-300 text-[#fbbf24] focus:ring-[#fbbf24] transition-all cursor-pointer"
                  />
                  <span className={`flex-1 ml-4 text-sm font-medium transition-all ${sub.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                    {sub.title}
                  </span>
                  <button className="text-gray-300 opacity-0 group-hover:opacity-100 transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 border-t border-gray-100 bg-white grid grid-cols-2 gap-4">
        <button 
          onClick={onDelete}
          className="bg-white border border-gray-200 text-gray-700 font-semibold py-4 rounded-2xl hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all"
        >
          Delete Task
        </button>
        <button 
          onClick={handleSave}
          className="bg-[#fbbf24] hover:bg-[#f59e0b] text-black font-bold py-4 rounded-2xl shadow-lg shadow-yellow-100 transform active:scale-95 transition-all"
        >
          Save changes
        </button>
      </div>
    </div>
  );
};

export default TaskDetailView;
