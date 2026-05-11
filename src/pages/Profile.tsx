import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Shield, 
  Settings, 
  LogOut, 
  Trash2, 
  ChevronLeft,
  Lock,
  Bell
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: <Shield size={20} />, label: 'الأمان والخصوصية', color: 'text-blue-500' },
    { icon: <Bell size={20} />, label: 'التنبيهات', color: 'text-orange-500' },
    { icon: <Settings size={20} />, label: 'إعدادات الحساب', color: 'text-slate-500' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-right">
      <header className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold">الملف الشخصي</h1>
      </header>

      {/* Profile Card */}
      <div className="glass-card p-8 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-lavender/10 rounded-full -mr-16 -mt-16" />
        <div className="w-24 h-24 bg-lavender/20 rounded-3xl flex items-center justify-center text-lavender mb-4 relative z-10">
          <User size={48} />
        </div>
        <h2 className="text-xl font-bold relative z-10">مايا أحمد</h2>
        <p className="text-slate-500 text-sm mb-4 relative z-10">maya.ahmed@example.com</p>
        <div className="px-4 py-1 bg-mint/10 text-mint text-[10px] font-bold rounded-full relative z-10">
          عضوة منذ ماي 2026
        </div>
      </div>

      {/* Security Info */}
      <div className="glass-card p-4 bg-blue-500/5 border-blue-500/10 flex items-center gap-4">
        <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shrink-0">
          <Lock size={20} />
        </div>
        <div className="flex-1">
          <div className="text-xs font-bold text-blue-600">تشفير AES-256 نشط</div>
          <p className="text-[10px] text-slate-500 leading-tight">بياناتك مشفرة محلياً ولا تخرج أبداً من جهازك.</p>
        </div>
      </div>

      {/* Menu List */}
      <div className="space-y-3">
        {menuItems.map((item, i) => (
          <motion.button
            key={i}
            whileHover={{ x: -5 }}
            className="w-full glass-card p-4 flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 bg-slate-100 dark:bg-slate-800 rounded-lg ${item.color}`}>
                {item.icon}
              </div>
              <span className="font-bold text-sm">{item.label}</span>
            </div>
            <ChevronLeft size={18} className="text-slate-300 group-hover:text-lavender transition-colors" />
          </motion.button>
        ))}
      </div>

      {/* Danger Zone */}
      <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <button className="w-full p-4 flex items-center gap-4 text-slate-500 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-2xl transition-all">
          <LogOut size={20} />
          <span>تسجيل الخروج</span>
        </button>
        <button className="w-full p-4 flex items-center gap-4 text-coral font-bold text-sm hover:bg-coral/5 rounded-2xl transition-all">
          <Trash2 size={20} />
          <span>حذف الحساب والبيانات نهائياً</span>
        </button>
      </div>

      <div className="text-center">
        <p className="text-[10px] text-slate-400">الإصدار 1.0.0 • Maaaki App</p>
      </div>
    </div>
  );
};

export default Profile;
