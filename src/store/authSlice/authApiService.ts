// authApiService.ts
import {API} from '../../api';
import {removeSpecificKeys} from '../utils';
import {useAppStore} from '..';
import {appUtils} from '@/utils';
import {translate} from '@/i18n/utils';
// import {Auth} from 'aws-amplify';
import {router} from 'expo-router';
import {AmplifyAuthError} from '@/@types';
import {AxiosError} from 'axios';
import {getUserData, updateFcmToken} from '../userSlice/userApiServices';

/**
 * Signs in a user using their email and password.
 *
 * 1. Validates the user's credentials against a schema.
 * 2. Attempts to sign in the user with AWS Amplify.
 * 3. Retrieves and sets the access token upon successful sign-in.
 * 4. Fetches and merges user data with the access token.
 * 5. Saves the user data and access token to Zustand and AsyncStorage/MMKV.
 * 6. Handles user redirection based on document status.
 * 7. Displays appropriate success or error messages using toast notifications.
 */
export const signIn = async (email: string, password: string) => {
  console.log('Signing in user with email', email, ' password ', password);

  try {
    //. Amplify sign in signing user
    const userSignin = await Auth.signIn({username: email, password});
    console.log('🚀 ~ signIn ~ userSignin:', userSignin);

    //  Getting access token
    const session = await Auth.currentAuthenticatedUser();
    const accessToken = session?.signInUserSession?.accessToken?.jwtToken;

    if (!accessToken) {
      throw new Error('Failed to retrieve access token.');
    }
    console.log('📌 Access token:', accessToken);

    // Fetch user from backend
    const userData = await getUserData(email);
    console.log('🚀 ~ signIn ~ userData:', userData);
    // extracting data

    if (userData) {
      // saving user data and token to local as well on state
      useAppStore.getState().saveInitialUserData(accessToken, userData);
      // setting user data to true
      useAppStore.getState().setIsAuthenticated(true);
      // fetching fcm token
      const fcmToken = await appUtils.fetchToken();
      const deviceId = await appUtils.getDeviceId();
      console.log('🚀 ~ signIn ~ deviceId:', deviceId);
      console.log('🚀 ~ signIn ~ fcmToken:', fcmToken);

      if (fcmToken && deviceId) {
        // updating fcm token
        const updatedToken = await updateFcmToken(userData._id, fcmToken, deviceId);
        console.log('🚀 ~ signIn ~ updatedToken:new123', updatedToken);
      }

      // getting document status
      const docStatus = userData.documentsStatus;
      console.log('Doc status at login', docStatus);
      // redirecting to the correct screen based on the document status
      if (userData?.hasBoatInfo === false && userData?.hasCaptainInfo === false) {
        router.replace('/(protected)/BoatInfoScreen');
      } else if (userData?.hasBoatInfo === true && userData?.hasCaptainInfo === false) {
        router.replace('/(protected)/CaptainInfoScreen');
      } else if (docStatus === 'PENDING' || docStatus === 'REJECTED' || docStatus === 'NOT_UPLOADED') {
        router.replace('/(protected)/FileUploadScreen');
      } else if (docStatus === 'APPROVED') {
        router.replace('/(protected)');
      } else {
        router.replace('/(protected)');
      }
    } else {
      // deleting user from amplify if user is not their in server
      // await Auth.deleteUser();
      // shwoing toast
      appUtils.showToast('Error', translate('MESSAGES.userDoesntExist'), 'error');
    }
  } catch (error) {
    console.log('🚀 ~ signIn ~ error:', error);
    /*
     ** handling global auth errors
     */
    handleAuthError(error, email);
  }
};
/**
 * signUp
 * @description This function is used to sign up a user
 * @param {string} firstName - user first name
 * @param {string} lastName - user last name
 * @param {string} email - user email
 * @param {string} password - user password
 * @param {Date} dateOfBirth - user date of birth
 */
export const signUp = async (
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  dateOfBirth: Date,
) => {
  try {
    // creating user in auth
    const userSignin = await Auth.signUp({
      username: email,
      password,
      attributes: {
        email,
        given_name: firstName,
        family_name: lastName,
      },
    });
    // extracting data
    const {userConfirmed, userSub} = userSignin;
    console.log('🚀 ~ userConfirmed:', userConfirmed);
    console.log('🚀 ~ userSignin:', userSignin);

    if (userSub) {
      // creating user in our backend
      const response = await API.post('/users/', {
        firstName,
        lastName,
        email,
        dateOfBirth: dateOfBirth?.toISOString().split('T')[0],
        cognitoId: userSub,
        role: 'USER',
      });
      console.log('🚀 ~ response: signUp', response);
      appUtils.showToast('success', translate('MESSAGES.accountCreationSuccess'), 'success');
      router.navigate({
        pathname: '/ConfirmSignUpScreen',
        params: {email, flowType: 'signUp'},
      });
    }
  } catch (error) {
    console.log('🚀 ~ error:signUp', error);
    /*
     ** handling global auth errors
     */
    handleAuthError(error);
  }
};
/**
 * Initiates the forgot password process for the specified email.
 *
 * 1. Sends a forgot password request using AWS Amplify's Auth module.
 * 2. If the email is valid, an OTP is sent to the email for password reset.
 * 3. Displays a success toast notification if the OTP is successfully sent.
 * 4. Navigates the user to the ResetPasswordScreen.
 *
 * Handles common errors such as non-existent users, unconfirmed users,
 * and cases where there is no registered email or phone number, by
 * displaying a success toast and navigating to the ResetPasswordScreen.
 *
 * @param {Object} param - Object containing the email.
 * @param {string} param.email - The email address to initiate the forgot password process.
 *
 * @throws Will throw an error if unable to proceed with the forgot password process.
 */

export const forgotPassword = async (email: string) => {
  try {
    // forgotiing password in amplify
    // const output = await Auth.forgotPassword(email);

    // const codeDetails = output?.CodeDeliveryDetails;
    // // checking deleivery mediumn
    // if (codeDetails?.DeliveryMedium === 'EMAIL') {
    //   appUtils.showToast('Success', translate('MESSAGES.OTPsent'), 'success');
    // }

    // Navigate to ResetPasswordScreen (use your correct screen path)
    router.navigate({
      pathname: '/ResetPasswordScreen',
      params: {
        email,
      },
    });
  } catch (error: unknown | Error) {
    console.log('🚀 ~ forgotPassword ~ error:', error);
    /*
     ** handling global auth errors
     */
    handleAuthError(error, email);
  }
};

/**
 * Changes the current user's password.
 *
 * @param {string} currentPassword - The user's current password.
 * @param {string} newPassword - The user's new password.
 *
 * @returns {Promise<string>} - A promise that resolves to a status message
 *   ('SUCCESS') if the password is successfully updated or rejects with an
 *   error if the operation fails.
 */
export const changePassword = async (currentPassword: string, newPassword: string) => {
  try {
    // getting authenticated user
    // const user = await Auth.currentAuthenticatedUser();
    // console.log('🚀 ~ user:!!@! !@', user?.attributes?.email);
    // console.log('🚀 ~ currentPassword:!!@!', currentPassword);
    // console.log('🚀 ~ usernewPassword', newPassword);
    // changing user password
    // await Auth.changePassword(user, currentPassword, newPassword);
    appUtils.showToast('success', translate('MESSAGES.passwordUpdateSuccess'), 'success');
    // console.log('🚀 ~ changePassword ~ user:', user);
  } catch (error) {
    console.log('🚀 ~ changePassword ~ error:', error);
    /*
     ** handling global auth errors
     */
    handleAuthError(error, 'changePassword');
    throw new Error('Unable to change password');
  }
};
/**
 * Resets the user's password with a new password.
 *
 * @param {string} newPassword - The new password.
 * @param {string} email - The user's email address.
 * @param {string} confirmationCode - The confirmation code sent to the user's email address.
 *
 * @throws {Error} If the password reset fails.
 */
export const resetPassword = async (email: string, newPassword: string, confirmationCode: string) => {
  try {
    // const checkNewPass = await Auth.forgotPasswordSubmit(email, confirmationCode, newPassword);
    // console.log('🚀 ~ checkNewPass:', checkNewPass);
    // showing toast
    appUtils.showToast('success', translate('MESSAGES.passwordUpdateSuccess'), 'success');
    router.dismissAll();
  } catch (error) {
    console.log('🚀 ~ resetPassword ~ error:', error);
    /*
     **  handling error globally
     */
    handleAuthError(error); // ✅ forward the error
  }
};
/**
 * Confirms a user's account using the confirmation code sent to their email address.
 *
 * @param {string} email - The user's email address.
 * @param {string} confirmationCode - The confirmation code sent to the user's email address.
 *
 * @throws {Error} If the confirmation fails.
 */
export const confirmSignup = async ({email, confirmationCode}: {email: string; confirmationCode: string}) => {
  try {
    // // confirming user
    // const result = await Auth.confirmSignUp(email, confirmationCode);
    // console.log('🚀 ~ result:', result);
    // // if confirmation is successful
    // if (result === 'SUCCESS') {
    //   // shwoing toast
    //   appUtils.showToast('Success', translate('MESSAGES.emailVerifiedSuccess'), 'success');
    //   router.dismissAll();
    //   // router.back();
    // }
  } catch (error) {
    console.log('🚀 ~ confirmSignup error:', error);
    /*
     ** handling global auth errors
     */
    handleAuthError(error);
  }
};
/**
 * Resends a confirmation code to the user's email address.
 *
 * @param {string} email - The user's email address.
 *
 * @returns {Promise<void>} - A promise that resolves if the OTP is resent successfully.
 *
 * @throws {Error} If the OTP resend fails.
 */
export const resendConfirmationCode = async (email: string, showToast: boolean = true): Promise<void> => {
  try {
    // resending otp for user confirmation
    // const resendingCode = await Auth.resendSignUp(email, {
    //   customKey: 'customValue',
    // });
    // console.log('🚀 ~ resendSignupOTP ~ resendingCode:', resendingCode);
    // // shwoing toast when resenidng is successful
    // if (resendingCode && showToast) {
    //   appUtils.showToast('success', translate('MESSAGES.OTPsent'), 'success');
    // }
  } catch (error) {
    console.log('🚀 ~ resendOTPCode: ~ error:', error);
    /*
     **   Handle auth errors globally
     */
    handleAuthError(error);
  }
};
/**
 * Signs out the user from Amplify Auth, clears local storage, and resets Zustand
 * state.
 *
 * If there is an error during sign out, it is handled by `handleAuthError`.
 *
 * @returns {Promise<void>}
 */
export const signOut = async (
  setlogoutLoading: React.Dispatch<React.SetStateAction<boolean>>,
  setConfirmLogoutVisible?: React.Dispatch<React.SetStateAction<boolean>>,
) => {
  try {
    // siging out user from amplify
    // await Auth.signOut();
    setlogoutLoading(false);
    setConfirmLogoutVisible?.(false);
    setTimeout(() => {
      // clearing local storage
      removeSpecificKeys();
      // cleraing user data from zustand
      useAppStore.getState().resetUser();
      // clearing user data
      useAppStore.getState().setIsAuthenticated(false);
    }, 500);
  } catch (error: unknown) {
    console.log('🚀 ~ signOut: ~ error:', error);
    /*
     **  handling error globally
     */
    handleAuthError(error);
  }
};
export const deactiveUser = async () => {
  try {
    // siging out user from amplify
    // await Auth.signOut();
    // clearing local storage
    removeSpecificKeys();
    // cleraing user data from zustand
    useAppStore.getState().resetUser();
    // clearing user data
    useAppStore.getState().setIsAuthenticated(false);
  } catch (error: unknown) {
    console.log('🚀 ~ signOut: ~ error:', error);
    /*
     **  handling error globally
     */
    handleAuthError(error);
  }
};
/**
 * Deletes a user by removing them from both AWS Amplify and the server.
 *
 * This function performs the following steps:
 * 1. Deletes the user from AWS Amplify.
 * 2. Deletes the user from the server using their userId.
 * 3. Clears the user's data and token from Zustand state.
 * 4. Redirects the user to the sign-in screen.
 * 5. Displays a success toast notification upon successful deletion.
 *
 * In case of an error during the process, the error is logged and handled by `handleAuthError`.
 *
 * @param {string} userId - The unique identifier of the user to be deleted.
 * @throws Will throw an error if unable to delete the user.
 */

export const deleteUserData = async (
  userId: string,
  setlogoutLoading: React.Dispatch<React.SetStateAction<boolean>>,
  setConfirmDeleteVisible: React.Dispatch<React.SetStateAction<boolean>>,
) => {
  try {
    // deleting user from amplify
    // await Auth.deleteUser();
    // delteing user from server
    const response = await API.delete(`/users/${userId}`); // Token auto-injected by interceptor!
    console.log('🚀 ~ deleteUserData ~ response:', response);
    // showing toast
    setlogoutLoading(false);
    setConfirmDeleteVisible(false);
    setTimeout(() => {
      // clearing user data
      useAppStore.getState().setIsAuthenticated(false);
      // Clear user + token from Zustand
      useAppStore.getState().resetUser();
      removeSpecificKeys();
    }, 500);

    // router.dismissAll();

    // redireting it to signinscreen
    // router.replace('/SignInScreen');
  } catch (error: unknown | AxiosError) {
    console.log('🚀 ~ deleteUser: ~ error:', error);
    /*
     **  handling error globally
     */
    handleAuthError(error);
  }
};
/**
 * Handles errors encountered during authentication.
 *
 * This function takes an error object as a parameter and attempts to
 * determine the cause of the error. It then displays a toast notification
 * with a relevant error message.
 *
 * @param {unknown | AxiosError | AmplifyAuthError} error - The error object to be handled.
 * @param {string} [email] - The email address associated with the user.
 * @returns {void}
 */
const handleAuthError = (error: unknown | AxiosError | AmplifyAuthError, payload?: string): void => {
  console.log('🚀 ~ handleAuthError ~ error:', error);
  let firstMessage = 'Error';
  let secondMessage = '';
  // checking if errir is caused by axios
  if (error instanceof AxiosError) {
    console.log('🚀 ~ handleAuthError ~ error?.response?.data?.message:', error?.response?.data?.message);
    secondMessage = error?.response?.data?.message || translate('errorBoundaryLable');
  }
  // chekcing if error is caused by amplify
  else if (error && typeof error === 'object' && 'message' in error) {
    const errorMessage = (error as AmplifyAuthError).message;
    console.log('🚀 ~ handleAuthError ~ errorMessage ', errorMessage);

    switch (errorMessage) {
      case 'User is not confirmed.':
        firstMessage = translate('MESSAGES.userNotConfirmed');
        secondMessage = translate('MESSAGES.verificationSentCode');

        router.navigate({
          pathname: '/ConfirmSignUpScreen',
          params: {email: payload},
        });
        break;
      case 'User already exists':
        secondMessage = translate('MESSAGES.emailAlreadyExists');
        break;

      case 'User does not exist.':
        secondMessage = translate('MESSAGES.userDoesntExist');
        break;
      case 'Username/client id combination not found.':
        secondMessage = translate('MESSAGES.userDoesntExist');
        break;
      case 'Cannot reset password for the user as there is no registered/verified email or phone_number':
        firstMessage = translate('MESSAGES.userNotConfirmed');
        secondMessage = translate('MESSAGES.verificationSentCode');

        router.navigate({
          pathname: '/ConfirmSignUpScreen',
          params: {email: payload},
        });
        break;

      case 'Incorrect username or password.':
        secondMessage = translate('MESSAGES.incorrectEmailOrPass');
        if (payload && payload === 'changePassword') {
          secondMessage = translate('MESSAGES.oldPasswordIncorrect');
        }
        break;

      case 'User is already confirmed.':
        secondMessage = translate('MESSAGES.userIsAlreadyConfirmed');
        break;

      case 'Invalid verification code provided, please try again.':
        secondMessage = translate('MESSAGES.invalidOTPProvided');
        break;

      case 'Exceed max confirmation code attempts. Please resend confirmation code and retry.':
        secondMessage = translate('MESSAGES.tooManyAttempts');
        break;

      case 'Code expired':
        secondMessage = translate('MESSAGES.expiredOTP');

        break;
      case 'Code mismatch':
        secondMessage = translate('MESSAGES.invalidOTPProvided');
        break;

      case 'Confirmation code expired':
        secondMessage = translate('MESSAGES.expiredOTP');
        break;

      case 'Attempt limit exceeded, please try after some time.':
        secondMessage = translate('MESSAGES.limitExceed');
        break;
      case 'Exceeded daily email limit for the operation or the account. If a higher limit is required, please configure your user pool to use your own Amazon SES configuration for sending email.':
        secondMessage = translate('MESSAGES.limitExceed');
        break;

      case 'Password did not conform with policy: Password not long enough':
        secondMessage = translate('MESSAGES.passwordLength');
        break;

      case 'Password reset required for the user':
        secondMessage = translate('MESSAGES.passwordResetRequired');
        break;

      case 'Network error':
        secondMessage = translate('MESSAGES.connectionUnavail');
        break;

      default:
        secondMessage = errorMessage || translate('errorBoundaryLable');
    }
  } else {
    firstMessage = 'Error';
    secondMessage = translate('errorBoundaryLable');
  }

  appUtils.showToast(`${firstMessage}`, `${secondMessage}`, 'error');
};
