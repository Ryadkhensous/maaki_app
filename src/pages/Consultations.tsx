import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  Phone, 
  Video, 
  Clock, 
  ShieldCheck,
  ChevronLeft,
  Star
} from 'lucide-react';

const Consultations: React.FC = () => {
  const specialists = [
    { name: 'د. سارة عمراني', role: 'أخصائية نفسية', rating: 4.9, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100&h=100' },
    { name: 'ليلى بن علي', role: 'معالجة سلوكية', rating: 4.8, image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=100&h=100' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <header>
        <h1 className="text-2xl font-bold">الاستشارات</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">محادثات آمنة ومشفرة تماماً.</p>
      </header>

      {/* Security Banner */}
      <div className="glass-card p-4 bg-mint/10 border-mint/20 flex gap-3 items-center">
        <ShieldCheck className="text-mint shrink-0" size={20} />
        <p className="text-[10px] text-slate-600 dark:text-slate-400 font-medium">
          جميع الاتصالات مشفرة بتقنية <strong>AES-256-GCM</strong>. تُحذف رسائلك تلقائياً بعد 24 ساعة.
        </p>
      </div>

      {/* Booking Types */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: <MessageSquare size={20} />, label: 'محادثة', color: 'bg-lavender' },
          { icon: <Phone size={20} />, label: 'صوت', color: 'bg-mint' },
          { icon: <Video size={20} />, label: 'فيديو', color: 'bg-blue-500' },
        ].map((type, i) => (
          <motion.button
            key={i}
            whileTap={{ scale: 0.95 }}
            className="glass-card p-4 flex flex-col items-center gap-2"
          >
            <div className={`w-10 h-10 ${type.color} rounded-full flex items-center justify-center text-white`}>
              {type.icon}
            </div>
            <span className="text-xs font-bold">{type.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Specialist List */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-bold">الأخصائيات المتاحات</h3>
          <button className="text-xs font-bold text-lavender">عرض الكل</button>
        </div>
        
        <div className="space-y-3">
          {specialists.map((spec, i) => (
            <motion.div
              key={i}
              whileHover={{ x: -5 }}
              className="glass-card p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <img src={spec.image} alt={spec.name} className="w-12 h-12 rounded-2xl object-cover" />
                <div>
                  <h4 className="font-bold text-sm">{spec.name}</h4>
                  <div className="text-[10px] text-slate-500 flex items-center gap-1">
                    {spec.role} • <Star size={10} className="fill-yellow-400 text-yellow-400" /> {spec.rating}
                  </div>
                </div>
              </div>
              <button className="p-2 bg-lavender/10 text-lavender rounded-xl">
                <ChevronLeft size={20} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* History */}
      <section className="glass-card p-5">
        <h3 className="font-bold mb-4">مواعيدي</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-400">
              <Clock size={24} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold">جلسة متابعة</div>
              <div className="text-xs text-slate-500">غداً الساعة 14:30 • د. سارة</div>
            </div>
            <div className="px-3 py-1 bg-mint/20 text-mint text-[10px] font-bold rounded-full">مؤكد</div>
          </div>
        </div>
      </section>

      <button className="btn-primary w-full py-4 shadow-lg shadow-lavender/30">
        حجز جلسة جديدة
      </button>
    </div>
  );
};

export default Consultations;
