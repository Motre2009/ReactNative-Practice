import type { ThemeMode } from '../types/auth';

export interface ThemeColors {
  background: string;
  card: string;
  inputBackground: string;
  border: string;
  text: string;
  textMuted: string;
  primary: string;
  primaryText: string;
  success: string;
  danger: string;
}

export const themeColors: Record<ThemeMode, ThemeColors> = {
  light: {
    background: '#f3f4f6',
    card: '#ffffff',
    inputBackground: '#ffffff',
    border: '#d1d5db',
    text: '#111827',
    textMuted: '#6b7280',
    primary: '#2563eb',
    primaryText: '#ffffff',
    success: '#15803d',
    danger: '#dc2626',
  },
  dark: {
    background: '#111827',
    card: '#1f2937',
    inputBackground: '#0b1220',
    border: '#374151',
    text: '#f9fafb',
    textMuted: '#9ca3af',
    primary: '#3b82f6',
    primaryText: '#ffffff',
    success: '#4ade80',
    danger: '#f87171',
  },
};
