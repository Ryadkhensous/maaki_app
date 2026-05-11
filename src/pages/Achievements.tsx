import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Award, 
  Star, 
  Zap, 
  Heart,
  Lock,
  CheckCircle2
} from 'lucide-react';

const Achievements: React.FC = () => {
  const badges = [
    { title: 'الخطوة الأولى', desc: 'اكتمل التسجيل بنجاح', icon: <CheckCircle2 />, color: 'text-mint', earned: true },
    { title: '7 أيام', desc: 'أسبوع من الحرية', icon: <Zap />, color: 'text-yellow-500', earned: true },
    { title: '30 يوماً', desc: 'شهر من القوة', icon: <Trophy />, color: 'text-orange-500', earned: false },
    { title: 'مرشدة', desc: 'مساعدة شخص آخر', icon: <Heart />, color: 'text-coral', earned: false },
    { title: 'هدوء', desc: 'إكمال 10 جلسات', icon: <Star />, color: 'text-blue-500', earned: false },
    { title: 'كاتبة مذكرات', desc: '30 إدخالاً في السجل', icon: <Award />, color: 'text-lavender', earned: true },
  ];

  return (
    <div className="space-y-8 animate-fade-in text-right">
      <header className="text-center">
        <div className="inline-flex p-4 bg-lavender/20 rounded-full text-lavender mb-4">
          <Trophy size={48} />
        </div>
        <h1 className="text-2xl font-bold">أوسمتي وإنجازاتي</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">احتفلي بكل انتصار صغير.</p>
      </header>

      {/* Progress Card */}
      <div className="glass-card p-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-end mb-4">
            <div>
              <div className="text-4xl font-black text-lavender text-left">340</div>
              <div className="text-[10px] uppercase tracking-widest font-bold text-slate-500">إجمالي النقاط</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold">المستوى 4</div>
              <div className="text-[10px] text-slate-400">160 نقطة للمستوى 5</div>
            </div>
          </div>
          <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '65%' }}
              className="h-full bg-gradient-to-l from-lavender to-mint"
            />
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-2 gap-4">
        {badges.map((badge, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            className={`glass-card p-5 flex flex-col items-center text-center relative
              ${badge.earned ? 'opacity-100' : 'opacity-60 grayscale'}
            `}
          >
            {!badge.earned && (
              <div className="absolute top-2 left-2 text-slate-400">
                <Lock size={14} />
              </div>
            )}
            <div className={`w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 ${badge.color}`}>
              {React.cloneElement(badge.icon as React.ReactElement<{ size?: number }>, { size: 28 })}
            </div>
            <h3 className="font-bold text-sm mb-1">{badge.title}</h3>
            <p className="text-[10px] text-slate-500 leading-tight">{badge.desc}</p>
            
            {badge.earned && (
              <div className="mt-3 px-2 py-0.5 bg-mint/10 text-mint text-[8px] font-black uppercase rounded-full">
                تم الحصول عليه
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="text-center p-6 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
        <p className="text-xs text-slate-400 italic">"كل يوم هو فرصة جديدة للبداية."</p>
      </div>
    </div>
  );
};

export default Achievements;
