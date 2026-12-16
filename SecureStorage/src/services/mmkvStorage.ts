import type { MMKV } from 'react-native-mmkv';
import type { ThemeMode, UserProfile } from '../types/auth';

type AppStorage = Pick<MMKV, 'getString' | 'getNumber' | 'set' | 'remove'>;
type StoredValue = Parameters<AppStorage['set']>[1];

const KEYS = {
  THEME: 'app_theme',
  LAUNCH_COUNT: 'app_launch_count',
  USER_PROFILE: 'cached_user_profile',
};

let nativeStorageAvailable = false;

const createMemoryStorage = (): AppStorage => {
  const values = new Map<string, StoredValue>();

  return {
    getString: (key) => {
      const value = values.get(key);
      return typeof value === 'string' ? value : undefined;
    },
    getNumber: (key) => {
      const value = values.get(key);
      return typeof value === 'number' ? value : undefined;
    },
    set: (key, value) => {
      values.set(key, value);
    },
    remove: (key) => values.delete(key),
  };
};

const loadStorage = (): AppStorage => {
  try {
    const { createMMKV } = require('react-native-mmkv') as typeof import('react-native-mmkv');
    const mmkv = createMMKV();
    nativeStorageAvailable = true;
    return mmkv;
  } catch {
    return createMemoryStorage();
  }
};

export const storage = loadStorage();

export const isNativeStorageAvailable = (): boolean => nativeStorageAvailable;

export const mmkvStorage = {
  getTheme: (): ThemeMode => (storage.getString(KEYS.THEME) as ThemeMode) || 'light',
  setTheme: (theme: ThemeMode): void => {
    storage.set(KEYS.THEME, theme);
  },

  getLaunchCount: (): number => storage.getNumber(KEYS.LAUNCH_COUNT) ?? 0,
  incrementLaunchCount: (): number => {
    const nextCount = (storage.getNumber(KEYS.LAUNCH_COUNT) ?? 0) + 1;
    storage.set(KEYS.LAUNCH_COUNT, nextCount);
    return nextCount;
  },

  saveUserProfile: (profile: UserProfile): void => {
    storage.set(KEYS.USER_PROFILE, JSON.stringify(profile));
  },
  getUserProfile: (): UserProfile | null => {
    const raw = storage.getString(KEYS.USER_PROFILE);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  },
  clearUserCache: (): void => {
    storage.remove(KEYS.USER_PROFILE);
  },
};
