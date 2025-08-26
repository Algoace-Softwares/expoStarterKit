import {Linking} from 'react-native';
import {ErrorType, crashLogType} from './types';
import {Toast} from 'toastify-react-native';
import {DARK_COLORS, DEFAULT_COLORS} from '@/theme';
import {useAppStore} from '@/store';
import * as Device from 'expo-device';

export class CommonUtils {
  /**
   * Manually report a handled error.
   */
  crashLogs = ({filename, functionName, error, errorType = ErrorType.FATAL}: crashLogType): void => {
    if (__DEV__ || process.env.NODE_ENV === 'development') {
      console.log(`${filename} => ${functionName} ===> ${error}`, error);
      if (error instanceof Error) {
        const message = `${filename} => ${functionName} ====> ${error.message}`;
        console.log(message, errorType);
      }
    } else {
      // crashlytics().recordError(error);
    }
  };

  /**
   * Helper for opening a give URL in an external browser.
   */
  openLinkInBrowser = (url: string): void => {
    Linking.canOpenURL(url).then(canOpen => canOpen && Linking.openURL(url));
  };

  /*
   ** Get unique object make array into object key value pair key would be the id
   */
  getUniqueObject = <T extends Record<string, unknown>>(data: T[] = [], keyName: keyof T = ''): Record<string, T> => {
    const newData: Record<string, T> = {};
    data.forEach(item => {
      if (keyName in item) {
        newData[String(item[keyName])] = {...item};
      }
    });
    return newData;
  };

  /*
   ** Shuffle arrays
   */
  shuffleArray = <Type>(array: Type[]): Type[] => {
    let currentIndex = array.length;
    let randomIndex;

    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;

      [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
  };

  /*
   **Get unique array - remove duplicates
   */
  uniqueArray = <T>(array: T[]): T[] => {
    return array.filter((v, i, a) => a.indexOf(v) === i);
  };

  /*
   ** Avg calculation of rating
   */
  calculateAvgRating = <T extends number>(newRating: T, totalReviewerUsers: T, oldRating: T): string => {
    let temp = oldRating * totalReviewerUsers + newRating;
    temp = temp / (totalReviewerUsers + 1);
    return temp.toPrecision(2);
  };
  /*
   ** Showing toast
   */
  showToast = (text1: string, text2: string, preset?: 'success' | 'error' | 'info' | 'warn' | 'default') => {
    /*
     ** Getting color schema for checking is light or dark
     */
    const theme = useAppStore.getState().theme;

    // shwoing toast according to theme
    Toast.show({
      type: preset || 'default',
      text1: text1,
      text2: text2,
      progressBarColor: theme === 'dark' ? DARK_COLORS.primary : DEFAULT_COLORS.primary,
      theme: theme,
      onPress: () => Toast.hide(),
    });
  };

  /*
   ** Send email
   */
  sendEmail = async (subject: string, body: string, recipientEmail: string) => {
    try {
      // Construct the mailto URL
      const url = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

      // Check if the device can open the URL
      const canOpen = await Linking.canOpenURL(url);
      if (!canOpen) {
        throw new Error('Unable to open email client. Please check your email configuration.');
      }

      // Open the email client with the constructed URL
      await Linking.openURL(url);
    } catch (error) {
      console.error('Failed to send email:', error);
      throw error;
    }
  };
  // TODO: add this functions with working
  /*
   ** Getting fcm token
   */
  // fetchToken = async () => {
  //   try {
  //     if (IS_IOS) {
  //       const authStatus = await messaging().requestPermission();
  //       const granted =
  //         authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
  //         authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  //       if (!granted) {
  //         appUtils.crashLogs({
  //           error: 'Notification Permission not enabled',
  //           filename: 'AppUtils',
  //           functionName: 'fetchToken',
  //         });
  //         return;
  //       }
  //     } else {
  //       if (Number(Platform.Version) >= 33) {
  //         const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
  //         console.debug('🔥 ~ requestNotificationPermission ~ result:', result);
  //         if (result !== PermissionsAndroid.RESULTS.GRANTED) {
  //           appUtils.crashLogs({
  //             error: 'Notification Permission not enabled',
  //             filename: 'AppUtils',
  //             functionName: 'fetchToken',
  //           });
  //           return;
  //         }
  //       }
  //     }

  //     await messaging().registerDeviceForRemoteMessages();
  //     const token = await messaging().getToken();
  //     console.log('📌 FCM token:', token);
  //     return token;
  //   } catch (error) {
  //     console.error('Error fetching FCM token:', error);
  //     throw error;
  //   }
  // };
  /*
   ** Getting the unique device ID
   */
  getDeviceId = async () => {
    try {
      const deviceId = await Device.modelId();
      if (!deviceId) {
        return '';
      }
      return deviceId;
    } catch (error) {
      console.error('Error getting device ID:', error);
      return '';
    }
  };
}
