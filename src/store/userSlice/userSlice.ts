import {StateCreator} from 'zustand';
import {removeSpecificKeys, sliceResetFns} from '../utils';
import {userSlice, userState} from './types';
import {saveStringStorage} from '@/utils/storage/storage';
import {ASYNC_USER_DATA_KEY, LOGDATA} from '@/constants';
import {userDataType} from '@/@types';

/*
 ** Initial state
 */
const initialState: userState = {
  userData: null,
  accessToken: null,
  loadingNewData: false,
  logData: [],
};

export const createUserSlice: StateCreator<userSlice> = (set, get) => {
  sliceResetFns.add(() => set(initialState));

  return {
    ...initialState,

    // ✅ Set user data and accessToken
    setUser: (user: Partial<userDataType>) => {
      set(state => ({
        userData: {...state.userData, ...user},
      }));
    },
    /**
     * Sets the loading state for new data.
     * @param {boolean} loading - The loading state.
     */
    setLoadingNewData: (loading: boolean) => {
      set({loadingNewData: loading});
    },
    /**
     * Sets the user's boat information in state.
     * @param {boolean} hasBoatInfo - The user's boat information.
     */
    setUserBoatInfo: (hasBoatInfo: boolean) => {
      // getting data from store
      const userData = get().userData;
      console.log('🚀 ~ userData:', userData);
      if (userData) {
        // updating data
        userData.hasBoatInfo = hasBoatInfo;
        console.log('🚀 ~ userData after update:', userData);
        // updating data in store
        set(state => ({
          userData: {...state.userData, ...userData},
        }));
        // saving data to storage
        saveStringStorage(ASYNC_USER_DATA_KEY, JSON.stringify(userData));
      }
    },
    /**
     * Sets the user's captain information in state.
     * @param {boolean} hasCaptainInfo - The user's captain information.
     */
    setUserCaptainInfo: (hasCaptainInfo: boolean) => {
      // getting data from store
      const userData = get().userData;
      console.log('🚀 ~ userData: captain info:', userData);
      if (userData) {
        // updating data
        userData.hasCaptainInfo = hasCaptainInfo;
        console.log('🚀 ~ userData after update:', userData);
        // updating data in store
        set(state => ({
          userData: {...state.userData, ...userData},
        }));
        // saving data to storage
        saveStringStorage(ASYNC_USER_DATA_KEY, JSON.stringify(userData));
      }
    },
    /**
     * Sets the user's access token in state.
     * This should only be called after the initial login.
     * @param {string} accessToken - The user's access token.
     */
    setAccessToken: (accessToken: string) => {
      set({accessToken});
    },
    /**
     * Saves user data and access token to storage and state.
     * This should only be called once, during the initial login.
     * @param {string} accessToken - The user's access token.
     * @param {userDataType} userData - The user's data.
     */
    saveInitialUserData: (accessToken, userData) => {
      saveStringStorage(ASYNC_USER_DATA_KEY, JSON.stringify(userData));
      set({userData, accessToken});
    },
    /**
     * Resets the user state by removing the user data from storage and setting the state
     * back to its initial state.
     */
    resetUser: () => {
      set(() => ({...initialState}));
      removeSpecificKeys();
    },

    addLog: (payload: unknown) =>
      set(state => {
        const {logData} = state;

        const isDuplicate = logData.some(
          item =>
            item.startDate === payload?.startDate &&
            item.endDate === payload?.endDate &&
            item.logType === payload?.logType,
        );

        if (isDuplicate) return state;
        if (payload?.logType) {
          const updatedLogData = [...logData, payload];
          console.log('Updated logData:', updatedLogData);

          // Save to local storage
          saveStringStorage(LOGDATA, JSON.stringify(updatedLogData));

          return {...state, logData: updatedLogData};
        }
        return state;
      }),
  };
};
