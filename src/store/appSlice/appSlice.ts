import {StateCreator} from 'zustand';
import {sliceResetFns} from '../utils';
import {appSlice, appStateType} from './types';
import {loadStorage, saveStringStorage} from '@/utils/storage/storage';
import {THEME_TOGGLE} from '@/constants';
import {ColorSchemeName} from 'react-native';

/*
 ** Initial states
 */
const initialState: appStateType = {
  theme: 'light',
  language: '',
};

export const createAppSlice: StateCreator<appSlice> = set => {
  sliceResetFns.add(() => set(initialState));
  return {
    ...initialState,
    // setting theme value
    setTheme: newTheme => set({theme: newTheme}),

    // saving theme value glabal state as we are using it in the app and local also
    saveTheme: (theme: 'dark' | 'light') => {
      set({theme});
      saveStringStorage(THEME_TOGGLE, JSON.stringify(theme));
    },
    // loading theme value from local storage
    loadTheme: () => {
      const theme: ColorSchemeName = loadStorage(THEME_TOGGLE);
      if (theme == 'light') {
        set({theme: 'light'});
      } else if (theme == 'dark') {
        set({theme: 'dark'});
      } else {
        set({theme: 'light'});
        saveStringStorage(THEME_TOGGLE, JSON.stringify('light'));
      }
    },

    // setting language value
    setLanguage: language => set({language}),
  };
};
