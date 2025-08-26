import axios from 'axios';
import {useAppStore} from '../store';
// import {Auth} from 'aws-amplify';
import {BASE_URL} from '@/constants';
import {router} from 'expo-router';
import {appUtils} from '@/utils';

export const API = axios.create({
  baseURL: BASE_URL,
});

/*
 ** Before every api request following be taken
 1 - we are getting accessToken as well as refresh token from the api
 2 - then we are decoding accesToken by external library
 3 - then we are cheking the xpiry time for the token
 4 - if the token is expire then we calling api to get latest token from the server
 5 - if token is not expire we are simply injecting our accessToken into header
 */
/*
 ** This mechnism every time when request gets
 */
API.interceptors.request.use(
  async config => {
    // Get token from Zustand
    const accessToken = useAppStore.getState().accessToken;

    // adding to the headers
    config.headers = config.headers || {};
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  },
  error => Promise.reject(error),
);
/*
 ** When axios returns something
 */
API.interceptors.response.use(
  response => response,
  async error => {
    console.log('🚀 ~ intersepter error: message', error.response?.data?.message);
    const originalRequest = error.config;
    if (error.response?.data?.message === 'Token user not found') {
      // Clear user + token from Zustand
      useAppStore.getState().resetUser();
      router.dismissTo('/SignInScreen');
      appUtils.showToast('error', 'User does not exist.', 'error');
      return Promise.reject(error);
    }
    if (error.response?.data?.message === 'User account is suspended') {
      // Clear user + token from Zustand
      useAppStore.getState().resetUser();
      router.dismissTo('/SignInScreen');
      appUtils.showToast('error', 'User account is suspended', 'error');
      return Promise.reject(error);
    }
    //checking if requrest is failed due to token expire
    if (error.response && error.response.status === 401) {
      try {
        // getting new token when there is token expire error
        // const session = await Auth.currentSession();
        // extracting new token
        // const newAccessToken = session.getAccessToken().getJwtToken();
        const newAccessToken = 'wyet6ghsgd';

        if (!newAccessToken) throw new Error('Missing new access token');

        // saving new token in zustand app state
        useAppStore.getState().setAccessToken(newAccessToken);

        // Update header & retry request
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return API(originalRequest);
      } catch (refreshError) {
        // Token refresh failed: log out the user
        // resetting store
        useAppStore.getState().resetUser();

        appUtils.showToast('error', 'Session expired', 'error');

        // Optionally redirect to sign-in screen here

        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
);
