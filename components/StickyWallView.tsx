
import React, { useState } from 'react';
import { StickyNote } from '../types';

interface StickyWallViewProps {
  notes: StickyNote[];
  onAddNote: () => void;
  onUpdateNote: (note: StickyNote) => void;
  onDeleteNote: (id: string) => void;
}

const StickyWallView: React.FC<StickyWallViewProps> = ({ notes, onAddNote, onUpdateNote, onDeleteNote }) => {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="animate-fade-in pb-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-5xl font-bold">Sticky Wall</h1>
        <button 
          onClick={onAddNote}
          className="bg-black text-white px-6 py-3 rounded-2xl font-bold hover:bg-gray-800 transition-all transform active:scale-95 shadow-lg flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add Note
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {notes.map(note => (
          <div 
            key={note.id} 
            className="group relative aspect-square p-8 rounded-[2rem] shadow-sm transition-all duration-300 hover:shadow-xl flex flex-col"
            style={{ backgroundColor: note.color || '#fef9c3' }}
          >
            {/* Note Header */}
            <div className="flex justify-between items-start mb-4">
              {editingId === note.id ? (
                <input 
                  autoFocus
                  className="bg-transparent text-xl font-bold w-full border-b border-black/10 focus:outline-none"
                  value={note.title}
                  onChange={(e) => onUpdateNote({ ...note, title: e.target.value })}
                  onBlur={() => setEditingId(null)}
                />
              ) : (
                <h3 
                  className="text-xl font-bold cursor-text flex-1"
                  onClick={() => setEditingId(note.id)}
                >
                  {note.title || 'Untitled'}
                </h3>
              )}
              
              <button 
                onClick={(e) => { e.stopPropagation(); onDeleteNote(note.id); }}
                className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-black/5 rounded-full transition-all text-gray-500 hover:text-red-600"
                title="Delete Note"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>

            {/* Note Content */}
            <div className="flex-1">
              <textarea 
                className="bg-transparent w-full h-full resize-none focus:outline-none text-gray-700 leading-relaxed placeholder-black/20"
                value={note.content}
                placeholder="Write something..."
                onChange={(e) => onUpdateNote({ ...note, content: e.target.value })}
              />
            </div>

            {/* Visual bottom-right curl effect for aesthetic */}
            <div className="absolute bottom-0 right-0 w-8 h-8 opacity-10 bg-gradient-to-tl from-black/20 to-transparent rounded-tl-full pointer-events-none"></div>
          </div>
        ))}

        {/* Empty State Call to Action */}
        {notes.length === 0 && (
          <div 
            onClick={onAddNote}
            className="aspect-square bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-all group p-8 text-center"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
               <svg className="w-8 h-8 text-gray-300 group-hover:text-[#fbbf24] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            </div>
            <p className="font-bold text-gray-400">Add a sticky note</p>
            <p className="text-xs text-gray-400 mt-2">Capture quick ideas or reminders</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StickyWallView;
