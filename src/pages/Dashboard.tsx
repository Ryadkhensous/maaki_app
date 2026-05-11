import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Calendar, 
  BookOpen, 
  ChevronLeft, 
  Award,
  Heart
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'أيام الحرية', value: '12', icon: <Zap className="text-yellow-500" />, badge: '🎉' },
    { label: 'جلسات استشارية', value: '3', icon: <Heart className="text-coral" />, badge: null },
    { label: 'مذكرات', value: '28', icon: <BookOpen className="text-blue-500" />, badge: null },
  ];

  const quickActions = [
    { title: 'متابعة التعافي', desc: 'رحلتك نحو الحرية', path: '/recovery', color: 'bg-lavender' },
    { title: 'حجز موعد', desc: 'تحدثي مع أخصائية', path: '/consultations', color: 'bg-mint' },
    { title: 'بوابة الأهل', desc: 'موارد وتوعية', path: '/parents', color: 'bg-blue-500' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">مرحباً، مايا</h1>
          <p className="text-slate-500 dark:text-slate-400">واصلي جهودك، نحن معك دائماً.</p>
        </div>
        <div className="w-12 h-12 bg-lavender/20 rounded-full flex items-center justify-center text-lavender">
          <Award size={28} />
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-4 flex flex-col items-center text-center"
          >
            <div className="mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold flex items-center gap-1">
              {stat.value} {stat.badge && <span className="text-sm">{stat.badge}</span>}
            </div>
            <div className="text-[10px] text-slate-500 uppercase font-semibold">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Feature Card */}
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="relative overflow-hidden bg-gradient-to-br from-lavender to-purple-600 rounded-3xl p-6 text-white shadow-xl"
      >
        <div className="relative z-10 text-right">
          <h2 className="text-xl font-bold mb-1">الاتجاه العام</h2>
          <p className="text-white/80 text-sm mb-4">روحك المعنوية ارتفعت بنسبة 15% هذا الأسبوع!</p>
          <div className="flex gap-2 flex-row-reverse">
            {[40, 60, 45, 70, 85, 80, 95].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col justify-end h-12">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  className="bg-white/30 rounded-t-sm w-full"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 left-0 p-4 opacity-20 rotate-12">
          <Zap size={100} />
        </div>
      </motion.div>

      {/* Quick Actions */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold px-1">إجراءات سريعة</h3>
        <div className="space-y-3">
          {quickActions.map((action, i) => (
            <Link to={action.path} key={i}>
              <motion.div
                whileHover={{ x: -5 }}
                className="glass-card p-4 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${action.color} rounded-2xl flex items-center justify-center text-white`}>
                    <ChevronLeft size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">{action.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{action.desc}</p>
                  </div>
                </div>
                <ChevronLeft className="text-slate-300 group-hover:text-lavender transition-colors" />
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Achievement Sneak Peek */}
      <section className="glass-card p-6 bg-mint/10 border-mint/20">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-mint">الإنجاز القادم</h3>
          <span className="text-xs font-bold text-mint bg-mint/20 px-2 py-1 rounded-full">30 يوم</span>
        </div>
        <div className="h-2 bg-white dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '40%' }}
            className="h-full bg-mint"
          />
        </div>
        <p className="text-xs text-slate-500 mt-2 text-center">بقي 18 يوماً للحصول على الوسام البرونزي!</p>
      </section>
    </div>
  );
};

export default Dashboard;
