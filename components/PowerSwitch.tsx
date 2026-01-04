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
        relative inline-flex h-16 w-32 shrink-0 cursor-pointer rounded-full border-2 border-transparent 
        transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2
        ${isOn ? 'bg-indigo-600' : 'bg-slate-200'}
      `}
      aria-pressed={isOn}
    >
      <span className="sr-only">Use setting</span>
      <span
        className={`
          pointer-events-none inline-block h-14 w-14 transform rounded-full bg-white shadow ring-0 
          transition duration-200 ease-in-out items-center justify-center flex
          ${isOn ? 'translate-x-16' : 'translate-x-0'}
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
          className={`w-8 h-8 ${isOn ? 'text-indigo-600' : 'text-slate-300'}`}
        >
          <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
          <line x1="12" y1="2" x2="12" y2="12" />
        </svg>
      </span>
    </button>
  );
};