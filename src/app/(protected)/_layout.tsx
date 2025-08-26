import React from 'react';
import {useAppStore} from '@/store';
import {Redirect, Stack} from 'expo-router';
import {Loading} from '@/components';

export default function ProtectedLayout() {
  /*
   ** Global stores varaibles
   */
  const isReady = useAppStore(state => state.isReady);
  const isAuthenticated = useAppStore(state => state.isAuthenticated);
  // const isOnBoardingDone = useAppStore(state => state.isOnBoardingDone);

  /*
   ** Hooks
   */

  /*
   ** Life Cycles
   */

  /*
   ** If app is not ready then showing a indicator
   */
  if (!isReady) {
    return <Loading fullScreen={true} />;
  }
  /*
   ** If user is not authenticated then redirecting it to the onbaording screen
   */
  // if (!isAuthenticated && isOnBoardingDone === false) {
  //   return <Redirect href='/OnboardingScreen' />;
  // }

  /*
   ** If user is not authenticated then redirecting it to the onbaording screen
   */
  if (!isAuthenticated) {
    return <Redirect href='/SignInScreen' />;
  }

  return (
    <Stack screenOptions={{headerShown: false}}>
      <Stack.Screen
        name='changePasswordScreen'
        options={{
          title: 'Change Password',
        }}
      />
      <Stack.Screen name='(tabs)' />
    </Stack>
  );
}
