import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useDashboardData } from '../hooks/useDashboardData';
import { CheckCircle2, Circle, Clock, Sun, Moon, Cloud, Save, LogOut } from 'lucide-react';

export default function DailyDashboard() {
  const { user, signOut } = useAuth();
  const today = new Date().toISOString().split('T')[0];
  const { data, updateData, loading, saving } = useDashboardData(today);

  if (loading) return (
    <div className="min-h-screen bg-aura-sand flex items-center justify-center font-serif text-2xl text-aura-slate animate-pulse">
      Breathe in...
    </div>
  );

  const handleTaskChange = (index, value) => {
    const newDaily3 = [...data.daily_3];
    newDaily3[index].task = value;
    updateData({ daily_3: newDaily3 });
  };

  const toggleTask = (index) => {
    const newDaily3 = [...data.daily_3];
    newDaily3[index].done = !newDaily3[index].done;
    updateData({ daily_3: newDaily3 });
  };

  return (
    <div className="min-h-screen bg-aura-offwhite font-sans text-aura-slate flex flex-col">
      {/* Navigation */}
      <nav className="p-6 flex justify-between items-center bg-white border-b border-stone-100">
        <div className="flex items-center gap-4">
          <h1 className="font-serif text-3xl tracking-tight">Aura</h1>
          <span className="h-4 w-px bg-stone-200"></span>
          <p className="text-stone-400 text-sm uppercase tracking-widest">
            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-400">
            {saving ? (
              <span className="flex items-center gap-1 animate-pulse"><Cloud size={14} /> Saving...</span>
            ) : (
              <span className="flex items-center gap-1 text-emerald-500/70"><Save size={14} /> Sanctuary Secure</span>
            )}
          </div>
          <button onClick={signOut} className="text-stone-400 hover:text-aura-indigo transition-colors">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full p-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Alignment & Reflection */}
        <div className="lg:col-span-4 space-y-12">
          <section className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Sun className="text-aura-indigo" size={20} />
              <h2 className="font-serif text-2xl">Morning Alignment</h2>
            </div>
            <div className="space-y-6">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2 block">I am grateful for...</label>
                <textarea 
                  className="w-full bg-aura-sand/30 border-none rounded-xl p-4 focus:ring-1 focus:ring-aura-indigo outline-none transition-all resize-none h-24 italic text-stone-600"
                  placeholder="The morning light, a fresh cup of tea..."
                  value={data.morning_gratitude || ''}
                  onChange={(e) => updateData({ morning_gratitude: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2 block">My intention is to...</label>
                <textarea 
                  className="w-full bg-aura-sand/30 border-none rounded-xl p-4 focus:ring-1 focus:ring-aura-indigo outline-none transition-all resize-none h-24 italic text-stone-600"
                  placeholder="Remain present during my meetings..."
                  value={data.morning_intention || ''}
                  onChange={(e) => updateData({ morning_intention: e.target.value })}
                />
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Moon className="text-aura-indigo" size={20} />
              <h2 className="font-serif text-2xl">Evening Reflection</h2>
            </div>
            <textarea 
              className="w-full bg-aura-sand/30 border-none rounded-xl p-4 focus:ring-1 focus:ring-aura-indigo outline-none transition-all resize-none h-40 italic text-stone-600"
              placeholder="What brought me peace today?"
              value={data.evening_reflection || ''}
              onChange={(e) => updateData({ evening_reflection: e.target.value })}
            />
          </section>
        </div>

        {/* Center Column: The Daily 3 */}
        <div className="lg:col-span-5 space-y-8">
          <div className="text-center mb-8">
            <h2 className="font-serif text-4xl mb-2 text-aura-slate">The Daily 3</h2>
            <p className="text-stone-400 text-sm tracking-wide">Focus on the essential. Release the rest.</p>
          </div>
          
          <div className="space-y-4">
            {data.daily_3.map((item, idx) => (
              <div key={idx} className="group relative bg-white border border-stone-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-4">
                <button 
                  onClick={() => toggleTask(idx)}
                  className={`transition-colors ${item.done ? 'text-aura-indigo' : 'text-stone-200 group-hover:text-stone-300'}`}
                >
                  {item.done ? <CheckCircle2 size={32} /> : <Circle size={32} />}
                </button>
                <input 
                  type="text"
                  placeholder={`Priority ${idx + 1}`}
                  className={`flex-1 text-xl outline-none bg-transparent transition-all ${item.done ? 'line-through text-stone-300' : 'text-aura-slate'}`}
                  value={item.task}
                  onChange={(e) => handleTaskChange(idx, e.target.value)}
                />
              </div>
            ))}
          </div>

          <div className="pt-8">
            <div className="bg-aura-slate text-white p-8 rounded-2xl shadow-xl overflow-hidden relative group">
              <div className="relative z-10">
                <h3 className="font-serif text-xl mb-2">Aura Co-Pilot</h3>
                <p className="text-stone-300 text-sm mb-6 leading-relaxed">Let me help you refine your intentions and align your day with purpose.</p>
                <button className="bg-white text-aura-slate px-6 py-2 rounded-full text-sm font-semibold hover:bg-aura-indigo hover:text-white transition-all">
                  Request Insight
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-aura-indigo/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-aura-indigo/40 transition-all"></div>
            </div>
          </div>
        </div>

        {/* Right Column: Time Blocks */}
        <div className="lg:col-span-3">
          <section className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm h-full">
            <div className="flex items-center gap-3 mb-8">
              <Clock className="text-aura-indigo" size={20} />
              <h2 className="font-serif text-2xl">Time Blocks</h2>
            </div>
            <div className="space-y-6">
              {['Morning', 'Afternoon', 'Evening'].map((period) => (
                <div key={period}>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-300 mb-3">{period}</h4>
                  <div className="space-y-3">
                    {[1, 2].map((i) => (
                      <div key={i} className="h-12 border-l-2 border-stone-50 pl-4 flex items-center group">
                        <div className="w-full h-full bg-aura-sand/20 rounded-lg group-hover:bg-aura-sand/50 transition-all cursor-pointer"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

      </main>
    </div>
  );
}
