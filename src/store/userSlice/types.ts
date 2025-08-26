/*
 ** User slice types
 */

import {userDataType} from '@/@types';

export interface userState {
  userData: userDataType | null;
  accessToken: string | null;
  loadingNewData: boolean;
  logData: [];
}

export interface userSlice extends userState {
  setUser: (user: Partial<userDataType>) => void;
  setAccessToken: (accessToken: string | null) => void;
  saveInitialUserData: (accessToken: string, userData: userDataType) => void;
  resetUser: () => void;
  addLog: (payload: unknown) => void;
  setLoadingNewData: (loading: boolean) => void;
  setUserBoatInfo: (hasBoatInfo: boolean) => void;
  setUserCaptainInfo: (hasCaptainInfo: boolean) => void;
}
