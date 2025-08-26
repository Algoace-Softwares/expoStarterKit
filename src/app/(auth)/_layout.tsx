import React from 'react';
import {Stack} from 'expo-router';

export default function AuthLayout() {
  /*
   **  Hooks
   */

  return (
    <Stack screenOptions={{headerShown: false}}>
      <Stack.Screen name='SignInScreen' />
      <Stack.Screen name='ForgotPasswordScreen' />
      <Stack.Screen name='SignUpScreen' />
      <Stack.Screen name='ConfirmSignUpScreen' />
      <Stack.Screen name='ResetPasswordScreen' />
      <Stack.Screen name='ContactScreen' />
    </Stack>
  );
}
