import {StateCreator} from 'zustand';
import {sliceResetFns} from '../utils';
import {authSlice, authState} from './types';

// If you don't need anything from authSlice, you can just keep this minimal:
const initialState: authState = {
  isAuthenticated: false,
  isReady: false,
  isOnBoardingDone: false,
};

export const createAuthSlice: StateCreator<authSlice> = set => {
  sliceResetFns.add(() => set(initialState));
  return {
    ...initialState,
    setIsAuthenticated: (isAuthenticated: boolean) => set({isAuthenticated}),
    setIsReady: (isReady: boolean) => set({isReady}),
    setIsOnBoardingDone: (isOnBoardingDone: boolean) => set({isOnBoardingDone}),
  };
};
