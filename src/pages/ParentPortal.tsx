import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  BookOpen, 
  Stethoscope, 
  Phone, 
  PlayCircle,
  ChevronLeft,
  AlertTriangle
} from 'lucide-react';

const ParentPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'resources' | 'symptoms'>('resources');

  const symptoms = [
    { cat: 'جسدي', items: ['تعب غير معتاد', 'فقدان الشهية', 'ارتجاف', 'احمرار العينين'] },
    { cat: 'نفسي', items: ['قلق مفاجئ', 'اكتئاب', 'سرعة الغضب', 'تقلب المزاج'] },
    { cat: 'سلوكي', items: ['عزلة', 'كذب متكرر', 'سرقة المال', 'ترك الهوايات'] },
  ];

  const resources = [
    { title: 'فهم الإدمان', type: 'مقال', time: '5 دقائق' },
    { title: 'كيف تتحدث مع ابنتك', type: 'فيديو', time: '12 دقيقة' },
    { title: 'دليل المواد المخدرة', type: 'PDF', time: '15 صفحة' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <header>
        <h1 className="text-2xl font-bold">بوابة الأهل</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">الفهم، الاكتشاف، والمرافقة.</p>
      </header>

      {/* Tab Switcher */}
      <div className="flex bg-slate-200/50 dark:bg-slate-800/50 p-1 rounded-xl">
        <button
          onClick={() => setActiveTab('resources')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all
            ${activeTab === 'resources' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500'}
          `}
        >
          الموارد
        </button>
        <button
          onClick={() => setActiveTab('symptoms')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all
            ${activeTab === 'symptoms' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500'}
          `}
        >
          الاكتشاف
        </button>
      </div>

      <div className="relative">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="ابحث عن موضوع..."
          className="w-full pr-10 pl-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-lavender"
        />
      </div>

      {activeTab === 'resources' ? (
        <section className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <motion.div whileTap={{ scale: 0.95 }} className="glass-card p-4 bg-blue-500/10 border-blue-500/20">
              <PlayCircle className="text-blue-500 mb-2" size={24} />
              <div className="text-sm font-bold">فيديوهات</div>
              <div className="text-[10px] text-slate-500">12 درساً</div>
            </motion.div>
            <motion.div whileTap={{ scale: 0.95 }} className="glass-card p-4 bg-orange-500/10 border-orange-500/20">
              <BookOpen className="text-orange-500 mb-2" size={24} />
              <div className="text-sm font-bold">أدلة</div>
              <div className="text-[10px] text-slate-500">8 كتيبات</div>
            </motion.div>
          </div>

          <div className="space-y-3">
            {resources.map((res, i) => (
              <div key={i} className="glass-card p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                    <BookOpen size={20} className="text-slate-400" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">{res.title}</div>
                    <div className="text-[10px] text-slate-400 uppercase font-bold">{res.type} • {res.time}</div>
                  </div>
                </div>
                <ChevronLeft size={18} className="text-slate-300" />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="space-y-6">
          <div className="glass-card p-4 bg-coral/10 border-coral/20 flex gap-4 items-center">
            <AlertTriangle className="text-coral shrink-0" size={24} />
            <p className="text-xs text-coral font-medium">
              هذه العلامات ليست تشخيصاً طبياً، بل هي تنبيهات يجب أخذها بعين الاعتبار.
            </p>
          </div>

          <div className="space-y-4">
            {symptoms.map((s, i) => (
              <div key={i} className="glass-card p-5 text-right">
                <h3 className="font-bold text-sm mb-3 border-b border-slate-100 dark:border-slate-800 pb-2">{s.cat}</h3>
                <div className="grid grid-cols-2 gap-2">
                  {s.items.map((item, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <div className="w-1 h-1 bg-lavender rounded-full" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button className="btn-secondary w-full">
            إجراء استبيان المخاطر
          </button>
        </section>
      )}

      {/* Emergency Contact */}
      <div className="glass-card p-6 bg-slate-900 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-coral rounded-2xl shadow-lg shadow-coral/30">
            <Phone size={24} />
          </div>
          <div>
            <div className="font-bold">هل تحتاج لمساعدة عاجلة؟</div>
            <div className="text-xs text-slate-400">خط الاستماع متاح 24/7 وبسرية تامة</div>
          </div>
        </div>
        <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold transition-all">
          اتصل على 0800 23 13 13
        </button>
      </div>
    </div>
  );
};

export default ParentPortal;
