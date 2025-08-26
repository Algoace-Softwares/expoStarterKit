import React, {useEffect, useState} from 'react';
import {Keyboard, StyleSheet, Text} from 'react-native';
import {AppButton, AppScreen, AppText, InputTextLabel, Loading} from '@/components';
import {useLocalSearchParams} from 'expo-router';
import {ZodError} from 'zod';
import {normalizeHeight} from '@/utils';
import {OTPCodeSchema, resetPasswordSchema} from '@/utils/SchemaValidation';
import {forgotPassword, resetPassword} from '@/store/authSlice/authApiService';
import {COLORS, Globaltypography, SPACING} from '@/theme';
import {en} from '@/labels';

export default function ResetPasswordScreen() {
  /*
   ** States
   */
  const {email}: {email: string} = useLocalSearchParams();
  const [confirmationCode, setConfirmationCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [countDown, setCountDown] = useState<number>(59);
  const [resendCode, setResendCode] = useState<boolean>(true);
  const [validationError, setValidationError] = useState<undefined | ZodError>(undefined);
  const [resendLoading, setResendLoading] = useState(false);

  /*
   * Hooks
   */
  /*
   *  Countdown timer for resend code
   *  This will start counting down from 59 seconds to 0
   *  and then enable the resend code button.
   */
  useEffect(() => {
    // if rensend code is false then only count start
    let interval: NodeJS.Timeout;
    if (resendCode === false) {
      interval = setInterval(() => {
        if (countDown < 1) {
          setResendCode(true);
          setCountDown(59);
          clearInterval(interval);
        } else {
          setCountDown(prevValue => prevValue - 1);
        }
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [resendCode, countDown]);
  /*
   * Functions
   */

  /*
   *  Btn press to make user Login
   */

  const handleResetPassword = async () => {
    try {
      setLoading(true);
      setValidationError(undefined);
      // parsing user data for validation checks
      resetPasswordSchema?.parse({newPassword: password, confirmPassword, confirmationCode});

      //  All validation passed
      await resetPassword(email.trim(), password?.trim(), confirmationCode?.trim());

      setLoading(false);
    } catch (error) {
      console.log('🚀 ~ handleResetPassword ~ error:', error);
      if (error instanceof ZodError) {
        setValidationError(error);
      }
    } finally {
      Keyboard.dismiss();
      setLoading(false);
    }
  };
  /**
   * Clears validation error for the specific field when real-time validation passes
   * @param fieldName - The name of the field that passed validation
   */
  const handleClearValidationError = (fieldName: string) => {
    if (validationError) {
      // Filter out the error for the specific field
      const filteredIssues = validationError.issues.filter(issue => issue.path[0] !== fieldName);
      console.log('🚀 ~ handleClearValidationError ~ filteredIssues:', filteredIssues);
      // if no issues are left, clear the validation error
      if (filteredIssues.length === 0) {
        setValidationError(undefined);
      } else {
        // Create new ZodError with remaining issues
        setValidationError(new ZodError(filteredIssues));
      }
    }
  };

  /**
   * Renders the footer section for resend code, loader, or countdown.
   * Shows loader if resendLoading, resend code UI if resendCode, else countdown timer.
   */
  const renderFooter = () => {
    if (resendLoading) {
      // Show loader when resend code is in progress
      return <Loading fullScreen={false} size={'small'} containerStyle={{marginTop: normalizeHeight('base')}} />;
    }
    if (resendCode) {
      // Show resend code option
      return (
        <AppText style={styles.dontHaveAccountStyle} presetStyle={'smallLabel'} presetColor={'textTransparent'}>
          {en.notReceiveCode}
          <AppText
            onPress={() => resendResetPasswordOTP()}
            presetStyle={'smallLabelBold'}
            presetColor={'textSecondary'}>
            {en.resendCode}
          </AppText>
        </AppText>
      );
    }
    // Show countdown timer
    return <Text style={styles.resendText}>{`Wait for 00:${countDown}`}</Text>;
  };
  /*
   ** Resends the reset password OTP to the user's email.
   *
   * This function attempts to resend the OTP for resetting the password by validating the email
   * and invoking the forgotPassword function. It handles loading states and validation errors
   * using Zod schema.
   *
   * Handles any Zod validation errors by setting them to be displayed below the text input.
   * Ensures loading state is reset regardless of success or failure.
   */
  const resendResetPasswordOTP = async () => {
    try {
      setResendLoading(true);
      setValidationError(undefined);

      // forgot password
      await forgotPassword(email?.trim());
      setResendCode(false);
    } catch (error) {
      console.log('🚀 ~ handleSignIn ~ error:', error);
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <AppScreen preset='scroll'>
      <AppText style={{paddingTop: SPACING.base}} transText={'resetPassword'} presetStyle={'heading'} />
      <AppText
        style={styles.headingLabelTextStyle}
        transText={'resetPasswordLabel'}
        presetStyle={'headingDescription'}
      />

      <InputTextLabel
        onChangeText={setConfirmationCode}
        textLable={'confirmationCode'}
        placeHolder='Enter your OTP'
        value={confirmationCode}
        validationError={validationError}
        keyType={'number-pad'}
        clearValidationError={handleClearValidationError}
        validationSchema={OTPCodeSchema}
      />

      <InputTextLabel
        placeHolder='Enter your new password'
        textLable={'newPassword'}
        onChangeText={setPassword}
        value={password}
        isPassword={true}
        validationError={validationError}
        clearValidationError={handleClearValidationError}
        validationSchema={resetPasswordSchema}
      />

      <InputTextLabel
        placeHolder='Enter your confirm password'
        textLable={'confirmPassword'}
        onChangeText={setConfirmPassword}
        value={confirmPassword}
        isPassword={true}
        validationError={validationError}
        clearValidationError={handleClearValidationError}
        validationSchema={resetPasswordSchema}
      />

      <AppButton title={'submit'} onPress={handleResetPassword} loading={loading} disabled={resendLoading} />
      {/* Render footer for resend code, loader, or countdown */}
      {renderFooter()}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  dontHaveAccountStyle: {
    marginTop: normalizeHeight('base'),
    // alignSelf: 'flex-end',
  },

  headingLabelTextStyle: {
    marginVertical: normalizeHeight('sm'),
  },
  resendText: {
    marginTop: normalizeHeight('base'),
    color: COLORS.textTransparent,
    // alignSelf: 'flex-end',
    ...Globaltypography.smallLabelBold,
  },
});
