export interface UserProfile {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image?: string;
}

export interface LoginResponse extends UserProfile {
  accessToken: string;
  refreshToken?: string;
}

export type ThemeMode = 'light' | 'dark';
