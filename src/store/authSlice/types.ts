export interface emailPassType {
  email: string;
  password: string;
}

export interface SignUpParams {
  emailAddress: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  state?: string;
  city?: string;
}

/*
 ** Auth slice type
 */
export interface authState {
  isReady: boolean;
  isAuthenticated: boolean;
  isOnBoardingDone: boolean;
}

export interface authSlice extends authState {
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setIsReady: (isReady: boolean) => void;
  setIsOnBoardingDone: (isOnBoardingDone: boolean) => void;
}
