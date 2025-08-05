// src/utils/constants.ts
export const APP_CONFIG = {
  name: 'Fireflies.ai',
  version: '1.0.0',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
} as const;

export const ROUTES = {
  home: '/',
  signIn: '/signin',
  dashboard: '/dashboard',
  meetings: '/meetings',
  profile: '/profile',
  settings: '/assistant-settings',
} as const;

export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1280,
} as const;
