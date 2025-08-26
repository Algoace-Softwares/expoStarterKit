/*
 ** AppSlicesTypes
 */
export interface appStateType {
  theme: 'light' | 'dark';
  language: string;
}

export interface appSlice extends appStateType {
  setTheme: (newTheme: 'light' | 'dark') => void;
  saveTheme: (theme: 'light' | 'dark') => void;
  loadTheme: () => void;
  setLanguage: (language: string) => void;
}
