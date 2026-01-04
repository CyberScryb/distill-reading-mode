import { StorageKeys } from './types';

declare const chrome: any;

// Initialize default state on installation
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    [StorageKeys.IS_ACTIVE]: false,
    [StorageKeys.USER_PREFERENCES]: {
      theme: 'light',
      fontSize: 'base',
      autoDistill: false
    }
  });
  console.log('Distill extension installed and initialized.');
});

// Listen for keyboard shortcuts (stub for Phase 7)
chrome.commands.onCommand.addListener((command: string) => {
  if (command === 'toggle-distill') {
    chrome.storage.local.get([StorageKeys.IS_ACTIVE], (result: any) => {
      const newState = !result[StorageKeys.IS_ACTIVE];
      chrome.storage.local.set({ [StorageKeys.IS_ACTIVE]: newState });
      // We would also notify the active tab here
    });
  }
});