import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Smile, 
  Meh, 
  Frown, 
  Calendar as CalendarIcon,
  Download
} from 'lucide-react';

const RecoveryTracker: React.FC = () => {
  const [selectedEmotion, setSelectedEmotion] = useState<number | null>(null);
  const [note, setNote] = useState('');

  const emotions = [
    { level: 1, icon: <Frown className="text-red-400" />, label: 'صعب' },
    { level: 2, icon: <Meh className="text-yellow-400" />, label: 'متوسط' },
    { level: 3, icon: <Smile className="text-mint" />, label: 'جيد' },
  ];

  const days = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">متابعتي</h1>
        <button className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
          <Download size={20} className="text-lavender" />
        </button>
      </header>

      {/* Daily Check-in */}
      <section className="glass-card p-6">
        <h2 className="text-lg font-bold mb-4">كيف تشعرين اليوم؟</h2>
        <div className="flex justify-between gap-4 mb-6">
          {emotions.map((emo) => (
            <button
              key={emo.level}
              onClick={() => setSelectedEmotion(emo.level)}
              className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2
                ${selectedEmotion === emo.level 
                  ? 'border-lavender bg-lavender/5' 
                  : 'border-slate-100 dark:border-slate-800 bg-transparent'}
              `}
            >
              {React.cloneElement(emo.icon as React.ReactElement<{ size?: number }>, { size: 32 })}
              <span className="text-xs font-medium">{emo.label}</span>
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-500">ملاحظات شخصية (اختياري)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="اكتبي ما يدور في ذهنك..."
            className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-lavender outline-none transition-all h-24 resize-none"
          />
        </div>

        <button className="btn-primary w-full mt-6">
          تسجيل يومي
        </button>
      </section>

      {/* Calendar View Mockup */}
      <section className="glass-card p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold">السجل التاريخي</h2>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <ChevronRight size={18} />
            <span className="font-semibold">ماي 2026</span>
            <ChevronLeft size={18} />
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map(d => (
            <div key={d} className="text-center text-[10px] font-bold text-slate-400 py-2">{d}</div>
          ))}
          {Array.from({ length: 31 }).map((_, i) => {
            const day = i + 1;
            const isToday = day === 11;
            const hasEntry = day < 11;
            const isRecovery = day % 7 !== 0;

            return (
              <div 
                key={i} 
                className={`h-10 rounded-lg flex items-center justify-center text-xs font-semibold relative
                  ${isToday ? 'bg-lavender text-white shadow-lg' : 
                    hasEntry ? 'bg-slate-100 dark:bg-slate-800' : 'text-slate-300'}
                `}
              >
                {day}
                {hasEntry && isRecovery && (
                  <div className="absolute bottom-1 w-1 h-1 bg-mint rounded-full" />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-around text-xs font-medium">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-mint rounded-full" />
            <span>يوم نظيف</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <div className="w-2 h-2 bg-slate-200 dark:bg-slate-700 rounded-full" />
            <span>لم يسجل</span>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-black text-mint">12</div>
          <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">الرقم القياسي</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-black text-lavender">45</div>
          <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">إجمالي الأيام</div>
        </div>
      </div>
    </div>
  );
};

export default RecoveryTracker;
