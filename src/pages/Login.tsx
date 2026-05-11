import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Fingerprint, ShieldCheck, Lock } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [pin, setPin] = useState('');

  const handlePin = (n: string) => {
    if (pin.length < 4) {
      const newPin = pin + n;
      setPin(newPin);
      if (newPin.length === 4) {
        // Simulate auth
        setTimeout(onLogin, 500);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-white dark:bg-bg-dark z-[100] flex flex-col items-center justify-center p-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xs text-center"
      >
        <div className="w-20 h-20 bg-lavender/20 rounded-3xl flex items-center justify-center text-lavender mx-auto mb-6">
          <ShieldCheck size={40} />
        </div>
        <h1 className="text-2xl font-bold mb-2">مرحباً بك في معك</h1>
        <p className="text-slate-500 text-sm mb-12">محمي بتشفير AES-256</p>

        <div className="flex justify-center gap-4 mb-12">
          {[1, 2, 3, 4].map((_, i) => (
            <div 
              key={i} 
              className={`w-4 h-4 rounded-full border-2 border-lavender transition-all
                ${pin.length > i ? 'bg-lavender scale-110' : 'bg-transparent'}
              `}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
            <button
              key={n}
              onClick={() => handlePin(String(n))}
              className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xl font-bold active:bg-lavender active:text-white transition-colors"
            >
              {n}
            </button>
          ))}
          <div />
          <button
            onClick={() => handlePin('0')}
            className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xl font-bold active:bg-lavender active:text-white transition-colors"
          >
            0
          </button>
          <button
            className="w-16 h-16 rounded-full flex items-center justify-center text-lavender"
          >
            <Fingerprint size={32} />
          </button>
        </div>

        <button 
          onClick={() => setPin('')}
          className="mt-8 text-xs font-bold text-slate-400 uppercase tracking-widest"
        >
          مسح
        </button>
      </motion.div>
    </div>
  );
};

export default Login;
