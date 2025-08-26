import {loadStorage, saveStringStorage} from '@/utils/storage/storage';
import {ASYNC_USER_DATA_KEY, IS_ONBOARDING_KEY} from '@/constants';
import {useAppStore} from '..';
import {userDataType} from '@/@types';
// import {Auth} from 'aws-amplify';
import {API} from '@/api';
import {appUtils} from '@/utils';
import {fetch} from '@react-native-community/netinfo';
import {AxiosError} from 'axios';
import {translate} from '@/i18n/utils';

/**
 * Fetches user data from local storage and updates the application state.
 *
 * 1. Loads user data and access token from local storage.
 * 2. Logs the loaded user data and token for debugging purposes.
 * 3. If valid user data and access token are present:
 *    - Updates the application state with the stored user data and token.
 *    - Fetches the latest user data from the server using the user primary key.
 *    - Updates the application state with the fetched user data.
 * 4. Handles any errors encountered during the process and logs them.
 */
export const fetchUserDataLocal = async () => {
  console.log('fetchUserDataLocal');
  try {
    useAppStore.getState().setLoadingNewData(true);
    // checking if internet is connected
    const {isConnected} = await fetch();
    console.log('🚀 ~ fetchUserDataLocal ~ isConnected:', isConnected);
    // getting user data from local storage
    const user = loadStorage<userDataType>(ASYNC_USER_DATA_KEY);
    const isOnBoarding = loadStorage<boolean>(IS_ONBOARDING_KEY);

    //setting true if user has completed is onboarding screens
    if (isOnBoarding === true) {
      useAppStore.setState({
        isOnBoardingDone: true,
      });
    }
    if (isConnected === false) {
      // setting data in store
      useAppStore.setState({
        userData: user,
        isAuthenticated: true,
        accessToken: null,
        isReady: true,
      });
      return;
    }
    // getting user data from AWS Amplify
    // // this will run even when the device is is offline or user is not logged in
    // const session = await Auth.currentSession();
    // console.log('🚀 ~ fetchUserDataLocal ~ session:', session);
    // // getting user access token
    // const accessToken = session.getAccessToken().getJwtToken();
    const accessToken = '1234567890';
    console.log('🚀 ~ fetchUserDataLocal ~ accessToken:', accessToken);

    // checking if user is logged in
    if (user && accessToken) {
      console.log('User is logged in');
      console.log('🚀 ~ fetchUserDataLocal ~ user:', user);
      // setting data in store
      useAppStore.setState({
        userData: user,
        isAuthenticated: true,
        accessToken: accessToken,
        isReady: true,
      });
      // getting user latest data from server
      const userData: userDataType = await getUserData(user?.email);
      console.log('🚀 ~ fetchUserDataLocal ~ userData:', userData);
      console.log('🚀 ~ fetchUserDataLocal ~ checking if user data is same:', user, userData, userData === user);
      if (userData) {
        // saving latest data in store
        useAppStore.getState().setUser(userData);
        // saving latest data in local storage
        saveStringStorage(ASYNC_USER_DATA_KEY, JSON.stringify(userData));
      }
      // saving latest data in store
    } else {
      console.log('Unauthenticated user');
      // saving initial values
      useAppStore.setState({
        userData: null,
        isAuthenticated: false,
        accessToken: null,
        isReady: true,
      });
    }
  } catch (error: unknown) {
    console.log('🚀 ~ fetchUserDataLocal: ~ error:', error);
    useAppStore.setState({
      userData: null,
      isAuthenticated: false,
      accessToken: null,
      isReady: true,
    });
    throw error;
  } finally {
    useAppStore.getState().setLoadingNewData(false);
  }
};
/**
 * Fetches user data from the server by email.
 *
 * @param {string} email - User's email address.
 * @returns {Promise<userDataType>} - User data.
 * @throws {Error} - If the request fails.
 */
export const getUserData = async (email: string, isSaveLocal = false) => {
  try {
    const response = await API.get(`/users?email=${encodeURIComponent(email)}`);
    const userData = response.data?.data as userDataType;
    console.log('🚀 ~ getUserData ~ response:', response);
    if (userData && isSaveLocal) {
      saveStringStorage(ASYNC_USER_DATA_KEY, JSON.stringify(userData));
    }
    return userData;
  } catch (error) {
    console.log('🚀 ~ getUserData ~ error:', error);
    throw error;
  }
};
/**
 * Updates a user's data.
 *
 * @param {string} userId - User's id.
 * @param {Partial<userDataType>} userData - User's data to update.
 *
 * @returns {Promise<userDataType>} - Updated user data.
 * @throws {Error} - If the request fails.
 */
export const updateUserData = async (userId: string, userData: Partial<userDataType>) => {
  try {
    const response = await API.patch(`/users/${userId}`, {userData});
    return response.data;
  } catch (error) {
    console.log('🚀 ~ updateUserData ~ error:', error);
    throw error;
  }
};
/**
 * Updates a user's FCM token.
 *
 * @param {string} userId - User's id.
 * @param {string} fcmToken - User's FCM token.
 * @param {string} deviceId - User's device id.
 *
 * @returns {Promise<userDataType>} - Updated user data.
 * @throws {Error} - If the request fails.
 */
export const updateFcmToken = async (userId: string, fcmToken: string, deviceId: string) => {
  console.log('🚀 ~ updateFcmToken ~ userId:new', userId, fcmToken, deviceId);
  try {
    const response = await API.patch(`/users/fcm/${userId}`, {fcmToken, deviceId, isFcmUpdate: true});
    return response.data;
  } catch (error) {
    console.log('🚀 ~ updateUserData ~ error:', error);
    throw error;
  }
};
/**
 * Generates a presigned URL for a document upload.
 *
 * @param {string} userId - User's id.
 * @param {string} fileName - File name.
 * @param {string} fileType - File type.
 * @param {string} folderName - Folder name.
 *
 * @returns {Promise<{putUrl: string; getUrl: string}>} - Presigned URL.
 * @throws {Error} - If the request fails.
 */
export const getDocumentPresignedUrl = async (
  userId: string,
  fileName: string,
  fileType: string,
  folderName: string,
) => {
  console.log('🚀 ~ getDocumentPresignedUrl ~ userId:', userId, fileName, fileType, folderName);
  try {
    const response = await API.post(`/documents/generate-presigned-url/${userId}`, {
      fileName,
      fileType,
      folderName,
    });
    console.log('🚀 ~ response:', response);

    return response.data?.data as {putUrl: string; getUrl: string};
  } catch (error) {
    console.log('🚀 ~ getDocumentPresignedUrl ~ error:', error);
    handleApiError(error);
    throw error;
  }
};

// /**
//  * Handles errors returned from API calls and shows toast with translated messages.
//  *
//  * @param error - The error object from API request
//  * @param fallbackTitle - Optional fallback toast title (default is 'Error')
//  */
export const handleApiError = async (error: unknown) => {
  console.log('🚀 ~ handleApiError ~ error:!!!@@', error);

  const firstMessage = 'Error';
  let secondMessage = translate('errorBoundaryLable'); // Default message

  if (error instanceof AxiosError) {
    const errorMessage = error?.message;
    console.log('🚀 ~ handleApiError ~ errorMessage:!!', errorMessage);
    const testedMessage = error?.message;
    console.log('🚀 ~ handleApiError ~ testedMessage:', testedMessage);

    switch (errorMessage) {
      case 'Your documents have already been approved.':
        secondMessage = translate('MESSAGES.approvedDocuments');
        break;
      case 'Network Error':
        secondMessage = translate('MESSAGES.connectionUnavail');
        break;

      default:
        secondMessage = translate('errorBoundaryLable');
    }
  }

  appUtils.showToast(firstMessage, secondMessage, 'error');
};
