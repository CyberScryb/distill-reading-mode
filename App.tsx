import React, { useEffect, useState } from 'react';
import { PowerSwitch } from './components/PowerSwitch';
import { StorageKeys } from './types';
import { getStorage, setStorage } from './services/storage';

declare const chrome: any;

const App: React.FC = () => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const init = async () => {
      const state = await getStorage<boolean>(StorageKeys.IS_ACTIVE);
      setIsActive(state ?? false);
      setIsLoading(false);
    };
    init();
  }, []);

  const handleToggle = async (newState: boolean) => {
    setIsActive(newState);
    await setStorage(StorageKeys.IS_ACTIVE, newState);
    
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab?.id) {
        chrome.tabs.sendMessage(tab.id, { 
          type: 'STATE_UPDATE', 
          payload: { isActive: newState } 
        });
      }
    } catch (e) {}
  };

  if (isLoading) return null;

  return (
    <div className="flex flex-col h-full p-6 bg-gradient-to-b from-zinc-950 via-zinc-900 to-black">
      <header className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black tracking-tight text-zinc-100">DISTILL</h1>
          <p className="text-[10px] uppercase tracking-widest text-red-500 font-extrabold">Dark Engine</p>
        </div>
        <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white text-lg font-black shadow-lg shadow-red-900/50 border border-red-500/30">D</div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center gap-6">
        <PowerSwitch 
          isOn={isActive} 
          onToggle={() => handleToggle(!isActive)} 
        />
        <p className="text-center text-xs text-zinc-500 font-medium px-4 leading-relaxed">
          Toggle to strip away ads, tracking, and clutter from the current page.
        </p>
      </main>

      <footer className="mt-auto pt-6 border-t border-zinc-800/50">
        <div className="flex justify-between items-center text-[10px] font-bold text-zinc-600">
          <span>VER 0.1.0</span>
          <span className="text-red-500">DARK MODE</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
