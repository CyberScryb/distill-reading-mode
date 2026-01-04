import { StorageKeys } from '../types';

declare const chrome: any;

export const getStorage = <T,>(key: StorageKeys): Promise<T | null> => {
  return new Promise((resolve) => {
    // Check if chrome runtime is available (defensive for dev environment)
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.local.get([key], (result: any) => {
        resolve(result[key] as T);
      });
    } else {
      console.warn('Chrome storage not available, returning null');
      resolve(null);
    }
  });
};

export const setStorage = <T,>(key: StorageKeys, value: T): Promise<void> => {
  return new Promise((resolve) => {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.local.set({ [key]: value }, () => {
        resolve();
      });
    } else {
      console.warn('Chrome storage not available, skipping save');
      resolve();
    }
  });
};