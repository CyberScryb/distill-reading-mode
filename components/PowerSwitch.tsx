import React from 'react';

interface PowerSwitchProps {
  isOn: boolean;
  onToggle: () => void;
}

export const PowerSwitch: React.FC<PowerSwitchProps> = ({ isOn, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`
        relative inline-flex h-16 w-32 shrink-0 cursor-pointer rounded-full border-2 
        transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-zinc-900
        ${isOn 
          ? 'bg-gradient-to-r from-red-700 via-red-600 to-red-500 border-red-400/30 shadow-lg shadow-red-900/50' 
          : 'bg-zinc-800 border-zinc-700'
        }
      `}
      aria-pressed={isOn}
    >
      <span className="sr-only">Use setting</span>
      <span
        className={`
          pointer-events-none inline-block h-14 w-14 transform rounded-full shadow-lg ring-0 
          transition-all duration-300 ease-in-out items-center justify-center flex
          ${isOn 
            ? 'translate-x-16 bg-white' 
            : 'translate-x-0 bg-zinc-600'
          }
        `}
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className={`w-8 h-8 transition-colors duration-300 ${isOn ? 'text-red-600' : 'text-zinc-400'}`}
        >
          <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
          <line x1="12" y1="2" x2="12" y2="12" />
        </svg>
      </span>
    </button>
  );
};
