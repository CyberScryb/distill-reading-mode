
export enum StorageKeys {
  IS_ACTIVE = 'distill_is_active',
  USER_PREFERENCES = 'distill_user_prefs',
  AUTO_DISTILL = 'distill_auto_mode'
}

export type DistillMode = 'article' | 'recipe' | 'product' | 'tutorial' | 'generic';

export interface DistillState {
  isActive: boolean;
}

export interface MessagePayload {
  type: 'STATE_UPDATE' | 'TOGGLE_AUTO';
  payload: any;
}

export interface DistilledContent {
  title: string;
  body: string;
  mode: DistillMode;
  url: string;
  readingTime: number;
  keywords: string[];
  metadata?: {
    image?: string;
    author?: string;
    date?: string;
  };
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'sepia';
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  fontFamily: 'sans' | 'serif';
  autoDistill: boolean;
  isHighlightEnabled: boolean;
  autoScrollSpeed: number; // 0 is off, 1-10 speed
}
