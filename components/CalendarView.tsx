
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Task, ExternalEvent } from '../types';
import { GoogleGenAI, Type } from "@google/genai";

interface CalendarViewProps {
  tasks: Task[];
  onSelectTask?: (id: string) => void;
  onAddTask?: (date: string) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ tasks, onSelectTask, onAddTask }) => {
  const [mode, setMode] = useState<'Day' | 'Week' | 'Month'>('Month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [today, setToday] = useState(new Date());
  const [externalEvents, setExternalEvents] = useState<ExternalEvent[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [showSyncOptions, setShowSyncOptions] = useState(false);

  // Keep "today" updated and shift currentDate if it was set to Today
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      if (now.toDateString() !== today.toDateString()) {
        const wasShowingToday = currentDate.toDateString() === today.toDateString();
        setToday(now);
        // If the user was viewing "Today" specifically, advance the calendar focus too
        if (wasShowingToday) {
          setCurrentDate(now);
        }
      }
    }, 10000); // Check every 10 seconds for snappy updates
    return () => clearInterval(timer);
  }, [today, currentDate]);

  const handleSync = async (provider: 'Google' | 'Outlook') => {
    setIsSyncing(true);
    setShowSyncOptions(false);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate 5 realistic calendar events for ${provider} Calendar for the month of ${monthYear}. 
                   The dates should be spread across the month. 
                   Return them as a JSON array.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                date: { type: Type.STRING, description: "YYYY-MM-DD format" },
                startTime: { type: Type.STRING, description: "HH:MM format" }
              },
              required: ["title", "description", "date", "startTime"]
            }
          }
        }
      });

      const data = JSON.parse(response.text || "[]");
      const formattedEvents: ExternalEvent[] = data.map((item: any, index: number) => ({
        id: `ext-${provider}-${Date.now()}-${index}`,
        title: item.title,
        description: item.description,
        date: item.date,
        startTime: item.startTime,
        source: provider,
        color: provider === 'Google' ? '#4285F4' : '#0078D4'
      }));

      setExternalEvents(prev => [...prev.filter(e => e.source !== provider), ...formattedEvents]);
    } catch (error) {
      console.error("Failed to sync calendar:", error);
      alert("Calendar sync simulation failed. Please try again.");
    } finally {
      setIsSyncing(false);
    }
  };

  const combinedItemsByDate = useMemo(() => {
    const map: Record<string, { tasks: Task[], events: ExternalEvent[] }> = {};
    
    tasks.forEach(task => {
      if (!map[task.dueDate]) map[task.dueDate] = { tasks: [], events: [] };
      map[task.dueDate].tasks.push(task);
    });

    externalEvents.forEach(event => {
      if (!map[event.date]) map[event.date] = { tasks: [], events: [] };
      map[event.date].events.push(event);
    });

    return map;
  }, [tasks, externalEvents]);

  const navigateDate = (direction: number) => {
    const newDate = new Date(currentDate);
    if (mode === 'Month') {
      newDate.setMonth(currentDate.getMonth() + direction);
    } else if (mode === 'Week') {
      newDate.setDate(currentDate.getDate() + direction * 7);
    } else {
      newDate.setDate(currentDate.getDate() + direction);
    }
    setCurrentDate(newDate);
  };

  const monthYearLabel = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const dayLabel = currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const renderMonthView = () => {
    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    let startDay = startOfMonth.getDay();
    startDay = startDay === 0 ? 6 : startDay - 1;

    const days = [];
    const prevMonthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
    for (let i = startDay - 1; i >= 0; i--) {
      const d = new Date(prevMonthEnd);
      d.setDate(prevMonthEnd.getDate() - i);
      days.push({ date: d, currentMonth: false });
    }
    for (let i = 1; i <= endOfMonth.getDate(); i++) {
      const d = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      days.push({ date: d, currentMonth: true });
    }
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      const d = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, i);
      days.push({ date: d, currentMonth: false });
    }

    return (
      <div className="flex flex-col h-full bg-white">
        {/* Days of Week Header */}
        <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50/30">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
            <div key={d} className="py-3 md:py-5 text-center text-[10px] md:text-[12px] font-black uppercase tracking-[0.2em] text-gray-400">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 flex-1 divide-x divide-y divide-gray-100 border-b border-gray-100">
          {days.map(({ date, currentMonth }, idx) => {
            const iso = date.toISOString().split('T')[0];
            const data = combinedItemsByDate[iso] || { tasks: [], events: [] };
            const isToday = date.toDateString() === today.toDateString();
            const isSelected = date.toDateString() === currentDate.toDateString();
            const hasActivity = data.tasks.length > 0 || data.events.length > 0;

            return (
              <div 
                key={idx}
                onClick={() => setCurrentDate(date)}
                onDoubleClick={() => { setCurrentDate(date); setMode('Day'); }}
                className={`
                  relative min-h-[70px] sm:min-h-[100px] md:min-h-[140px] p-1 sm:p-2 md:p-3 transition-all duration-300 group cursor-pointer
                  ${!currentMonth ? 'bg-gray-50/40 opacity-30 grayscale-[0.5]' : 'bg-white'}
                  ${isSelected ? 'bg-yellow-50/30 shadow-[inset_0_0_20px_rgba(251,191,36,0.05)]' : 'hover:bg-gray-50/60'}
                `}
              >
                {/* Date Number Badge */}
                <div className="flex justify-between items-start">
                  <span className={`
                    flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-xl text-xs sm:text-sm md:text-base font-black transition-all
                    ${isToday ? 'bg-black text-white shadow-lg scale-110 ring-4 ring-black/5' : ''}
                    ${isSelected && !isToday ? 'bg-yellow-400 text-black shadow-md' : ''}
                    ${!isSelected && !isToday ? 'text-gray-500 group-hover:text-black' : ''}
                  `}>
                    {date.getDate()}
                  </span>
                  
                  {/* Activity Glow indicator */}
                  {isToday && (
                    <div className="absolute top-2 right-2 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                    </div>
                  )}
                </div>

                {/* Content Area */}
                <div className="mt-1 sm:mt-2 space-y-1 overflow-hidden">
                  {/* Desktop: Task Labels */}
                  <div className="hidden md:flex flex-col gap-1">
                    {data.tasks.slice(0, 2).map(t => (
                      <div key={t.id} className={`text-[10px] font-bold truncate px-2 py-1 rounded-lg border-l-4 shadow-sm border ${t.completed ? 'bg-gray-50 border-gray-100 text-gray-400 border-l-gray-300' : 'bg-white border-yellow-100 text-gray-800 border-l-yellow-400'}`}>
                        {t.title}
                      </div>
                    ))}
                    {data.events.slice(0, 2).map(e => (
                      <div key={e.id} className="text-[10px] font-bold truncate bg-white border border-gray-100 px-2 py-1 rounded-lg text-gray-700 shadow-sm border-l-4" style={{ borderLeftColor: e.color }}>
                        <span className="opacity-50 text-[8px] mr-1">{e.startTime}</span>{e.title}
                      </div>
                    ))}
                    {(data.tasks.length + data.events.length) > 4 && (
                      <span className="text-[9px] font-black text-gray-300 uppercase tracking-wider pl-1">+{(data.tasks.length + data.events.length) - 4} more</span>
                    )}
                  </div>

                  {/* Mobile/Tablet: Activity Dots */}
                  <div className="md:hidden flex flex-wrap gap-1 mt-1 justify-center sm:justify-start">
                    {data.tasks.map(t => (
                      <div key={t.id} className={`w-1.5 h-1.5 rounded-full ${t.completed ? 'bg-gray-200' : 'bg-yellow-400'}`} />
                    ))}
                    {data.events.map(e => (
                      <div key={e.id} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: e.color }} />
                    ))}
                  </div>
                </div>

                {/* Grid Overlay for Selected Day */}
                {isSelected && (
                  <div className="absolute inset-0 pointer-events-none border-2 border-yellow-400/30 rounded-lg z-20"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderWeekView = () => {
    const d = new Date(currentDate);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const startOfWeek = new Date(d.setDate(diff));
    const days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      return date;
    });

    return (
      <div className="flex flex-col h-full overflow-hidden">
        <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50/50">
          {days.map(date => {
            const isToday = date.toDateString() === today.toDateString();
            return (
              <div key={date.toISOString()} className={`py-6 text-center transition-all ${isToday ? 'bg-yellow-50/30' : ''}`}>
                <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${isToday ? 'text-yellow-600' : 'text-gray-400'}`}>
                  {date.toLocaleDateString('en-US', { weekday: 'short' })}
                </p>
                <p className={`text-2xl font-black ${isToday ? 'text-black' : 'text-gray-800'}`}>{date.getDate()}</p>
                {isToday && <div className="mt-1 w-1.5 h-1.5 bg-yellow-400 rounded-full mx-auto"></div>}
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-7 flex-1 divide-x divide-gray-100 overflow-y-auto no-scrollbar bg-white">
          {days.map(date => {
            const iso = date.toISOString().split('T')[0];
            const data = combinedItemsByDate[iso] || { tasks: [], events: [] };
            return (
              <div key={iso} className={`p-4 min-h-[400px] hover:bg-gray-50/50 transition-colors group/col ${date.toDateString() === today.toDateString() ? 'bg-yellow-50/10' : ''}`}>
                <div className="space-y-3 relative z-10">
                  {data.tasks.map(t => (
                    <div key={t.id} onClick={(e) => { e.stopPropagation(); onSelectTask?.(t.id); }} className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer">
                      <p className={`text-sm font-bold text-gray-800 leading-tight mb-3 truncate ${t.completed ? 'line-through opacity-50' : ''}`}>{t.title}</p>
                      <div className="w-8 h-1.5 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(251,191,36,0.3)]"></div>
                    </div>
                  ))}
                  {data.events.map(e => (
                    <div key={e.id} className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group border-l-4" style={{ borderLeftColor: e.color }}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">{e.startTime}</span>
                        <span className="text-[9px] font-bold text-gray-300">{e.source}</span>
                      </div>
                      <p className="text-sm font-bold text-gray-800 leading-tight truncate">{e.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDayView = () => {
    const iso = currentDate.toISOString().split('T')[0];
    const data = combinedItemsByDate[iso] || { tasks: [], events: [] };
    const isToday = currentDate.toDateString() === today.toDateString();

    return (
      <div className="flex flex-col h-full bg-white p-6 md:p-16 overflow-y-auto no-scrollbar">
        <div className="mb-12">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 tracking-tighter">{dayLabel}</h2>
          <div className="flex items-center gap-6">
            <span className={`px-6 py-2 rounded-2xl text-[11px] font-black uppercase tracking-widest ${isToday ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'}`}>
              {isToday ? "Current Day" : "Viewing Schedule"}
            </span>
            <span className="text-sm font-bold text-gray-400 tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
              {data.tasks.length + data.events.length} items scheduled
            </span>
          </div>
        </div>

        <div className="grid gap-6 max-w-4xl">
          {data.tasks.map(t => (
            <div key={t.id} onClick={() => onSelectTask?.(t.id)} className="flex items-center gap-8 p-8 bg-gray-50/50 rounded-[2.5rem] border border-transparent hover:border-yellow-200 hover:bg-white hover:shadow-2xl transition-all group cursor-pointer">
              <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-lg font-black text-xl transition-all group-hover:scale-110 ${t.completed ? 'bg-gray-100 text-gray-400' : 'bg-yellow-400 text-black'}`}>
                {t.completed ? <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg> : <span>!</span>}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className={`text-2xl font-black truncate ${t.completed ? 'line-through text-gray-300' : 'text-gray-900'}`}>{t.title}</h4>
                <p className="text-gray-500 font-bold mt-2 truncate">{t.description || "Local task."}</p>
              </div>
            </div>
          ))}
          {data.events.map(e => (
            <div key={e.id} className="flex items-center gap-8 p-8 bg-white rounded-[2.5rem] border-2 border-gray-50 hover:border-blue-200 hover:shadow-2xl transition-all group cursor-default">
              <div className="w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-lg font-black text-xl transition-all group-hover:scale-110 bg-white border border-gray-100" style={{ color: e.color }}>
                {e.startTime}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-2xl font-black text-gray-900 truncate">{e.title}</h4>
                <p className="text-gray-500 font-bold mt-2 truncate flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase text-white" style={{ backgroundColor: e.color }}>{e.source}</span>
                  {e.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="animate-fade-in flex flex-col h-full min-h-[800px] max-w-full pb-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10 px-4">
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter">
              {mode === 'Day' ? 'Schedule' : mode === 'Week' ? 'Planner' : 'Calendar'}
            </h1>
            <div className="hidden md:flex bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm text-xl font-black text-yellow-500">
              {tasks.length + externalEvents.length}
            </div>
          </div>
          <p className="text-gray-400 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs">
            {mode === 'Month' ? monthYearLabel : mode === 'Day' ? dayLabel : `Week starting ${currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="relative">
            <button 
              onClick={() => setShowSyncOptions(!showSyncOptions)}
              disabled={isSyncing}
              className={`
                flex items-center gap-2 px-6 py-4 rounded-[2rem] text-xs font-black uppercase tracking-widest transition-all shadow-xl
                ${isSyncing ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:scale-105 active:scale-95'}
              `}
            >
              {isSyncing ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Syncing...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  Sync Calendar
                </>
              )}
            </button>
            {showSyncOptions && (
              <div className="absolute top-full mt-4 right-0 w-64 bg-white rounded-3xl shadow-2xl p-4 border border-gray-100 z-[70] animate-fade-in">
                <p className="text-[10px] font-black uppercase text-gray-400 mb-4 px-2 tracking-[0.2em]">Select Provider</p>
                <div className="space-y-2">
                  <button onClick={() => handleSync('Google')} className="w-full flex items-center gap-3 p-4 rounded-2xl hover:bg-gray-50 transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center border border-gray-50 group-hover:scale-110 transition-all">
                      <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="G" className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-gray-800">Google Calendar</span>
                  </button>
                  <button onClick={() => handleSync('Outlook')} className="w-full flex items-center gap-3 p-4 rounded-2xl hover:bg-gray-50 transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-[#0078D4] shadow-sm flex items-center justify-center group-hover:scale-110 transition-all">
                      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1 14.5h-2v-5h2v5zm0-6.5h-2V7h2v3z"/></svg>
                    </div>
                    <span className="font-bold text-gray-800">Outlook Calendar</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center bg-white border border-gray-100 rounded-[2rem] shadow-xl overflow-hidden p-1.5">
            <button onClick={() => navigateDate(-1)} className="p-4 hover:bg-gray-50 rounded-2xl transition-all text-gray-400 hover:text-black hover:scale-110">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={() => setCurrentDate(today)} className="px-8 py-3 text-[11px] font-black uppercase tracking-widest text-gray-600 hover:text-black hover:bg-gray-50 rounded-2xl transition-all">
              Today
            </button>
            <button onClick={() => navigateDate(1)} className="p-4 hover:bg-gray-50 rounded-2xl transition-all text-gray-400 hover:text-black hover:scale-110">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>

          <div className="bg-gray-100 p-2 rounded-[2rem] flex shadow-inner border border-gray-200/50">
            {['Day', 'Week', 'Month'].map(m => (
              <button 
                key={m}
                onClick={() => setMode(m as any)}
                className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${mode === m ? 'bg-white shadow-lg text-black scale-105 ring-1 ring-gray-100' : 'text-gray-400 hover:text-gray-600'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-[4rem] border border-gray-100 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col relative group/container">
        {mode === 'Month' && renderMonthView()}
        {mode === 'Week' && renderWeekView()}
        {mode === 'Day' && renderDayView()}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-yellow-400/5 rounded-full blur-[100px] pointer-events-none -z-10 group-hover/container:bg-yellow-400/10 transition-colors duration-1000"></div>
      </div>
    </div>
  );
};

export default CalendarView;
