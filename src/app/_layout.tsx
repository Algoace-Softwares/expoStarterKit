import React from 'react';
import {Slot} from 'expo-router';
import {useEffect, useState} from 'react';
import {initI18n} from '@/i18n';
import {ThemeProvider} from '@react-navigation/native';
import {useThemeConfig} from '@/theme';
import BaseConfig from '@/config';
import {useAppStore} from '@/store';
import ErrorBoundary from '@/components/ErrorBoundary';
import {normalizeHeight} from '@/utils';
import {fetchUserDataLocal} from '@/store/userSlice/userApiServices';
import * as SplashScreen from 'expo-splash-screen';
import ToastManager from 'toastify-react-native';
import {useBackButtonHandler} from '@/hooks/useAppNavigation';

SplashScreen.preventAutoHideAsync();

// Set the animation options. This is optional.
SplashScreen.setOptions({
  fade: true,
});

/**
 * This is a list of all the route names that will exit the app if the back button
 * is pressed while in that screen. Only affects Android.
 */
const exitRoutes = BaseConfig.exitRoutes;
/*
/*
 ** Root layout first it gets loaded
 */

export default function RootLayout() {
  const [, setIsI18nInitialized] = useState(false);
  const [, setRecoveredFromError] = useState(false);
  /*
   **  Hooks
   */
  const theme = useThemeConfig();
  const loadTheme = useAppStore(state => state.loadTheme);
  const isReady = useAppStore(state => state.isReady);

  /*
   ** LifeCycles methods
   */
  useEffect(() => {
    // loading theme for first time
    loadTheme();
    // initializing i18n
    initI18n().then(() => {
      setIsI18nInitialized(true);
    });
    /*
     ** Fetching user data locally as well as from server
     */
    fetchUserDataLocal().finally(() => {
      console.log('hiding splash screen', isReady);
      SplashScreen.hideAsync();
    });
  }, []);

  /*
   ** Back handler for android
   */
  useBackButtonHandler(routeName => exitRoutes.includes(routeName));

  return (
    <ErrorBoundary catchErrors={BaseConfig.catchErrors} onReset={() => setRecoveredFromError(true)}>
      <ThemeProvider value={theme}>
        <Slot />
      </ThemeProvider>
      <ToastManager topOffset={normalizeHeight(40)} />
    </ErrorBoundary>
  );
}

// TODO: add system theme also
// TODO: add fcm token also
// TODO: add onboarding screen with cursoal screens
