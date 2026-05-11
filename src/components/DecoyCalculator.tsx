import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DecoyCalculatorProps {
  onExit: () => void;
}

const DecoyCalculator: React.FC<DecoyCalculatorProps> = ({ onExit }) => {
  const [display, setDisplay] = useState('0');
  const [history, setHistory] = useState<string[]>([]);

  const handleNumber = (num: string) => {
    setDisplay(prev => prev === '0' ? num : prev + num);
  };

  const handleClear = () => {
    setDisplay('0');
  };

  const handleEqual = () => {
    // Secret Exit Logic: If display is "1234" (example secret code), exit panic mode
    if (display === '1234') {
      onExit();
      return;
    }

    try {
      // Basic math evaluation (unsafe for production, but fine for a decoy mockup)
      // eslint-disable-next-line no-eval
      const result = eval(display.replace('×', '*').replace('÷', '/'));
      setHistory([...history, `${display} = ${result}`]);
      setDisplay(String(result));
    } catch {
      setDisplay('Error');
    }
  };

  const buttons = [
    'C', '÷', '×', 'DEL',
    '7', '8', '9', '-',
    '4', '5', '6', '+',
    '1', '2', '3', '=',
    '0', '.', '%', 'AC'
  ];

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center p-4 z-[9999]">
      <div className="w-full max-w-sm bg-zinc-900 rounded-3xl p-6 shadow-2xl border border-zinc-800">
        <div className="text-right mb-8">
          <div className="text-zinc-500 text-sm h-6 overflow-hidden">
            {history[history.length - 1] || ''}
          </div>
          <div className="text-white text-6xl font-light tracking-tighter truncate">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn) => (
            <motion.button
              key={btn}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                if (btn === '=') handleEqual();
                else if (btn === 'C' || btn === 'AC') handleClear();
                else if (btn === 'DEL') setDisplay(d => d.length > 1 ? d.slice(0, -1) : '0');
                else handleNumber(btn);
              }}
              className={`h-16 rounded-2xl flex items-center justify-center text-xl font-medium transition-colors
                ${btn === '=' ? 'bg-orange-500 text-white col-span-1' : 
                  ['+', '-', '×', '÷'].includes(btn) ? 'bg-zinc-800 text-orange-500' :
                  ['C', 'AC', 'DEL', '%'].includes(btn) ? 'bg-zinc-800 text-zinc-400' :
                  'bg-zinc-800 text-white hover:bg-zinc-700'}
              `}
            >
              {btn}
            </motion.button>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-zinc-600 text-xs uppercase tracking-widest">Calculatrice Standard v1.0</p>
        </div>
      </div>
    </div>
  );
};

export default DecoyCalculator;
