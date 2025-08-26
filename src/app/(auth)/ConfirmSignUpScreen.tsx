import React, {useEffect, useState} from 'react';
import {StyleSheet, Text} from 'react-native';
import {AppButton, AppScreen, AppText, InputTextLabel, Loading} from '@/components';
import {useLocalSearchParams} from 'expo-router';
import {ZodError} from 'zod';
import {normalizeHeight} from '@/utils';
import {confirmSignup, resendConfirmationCode} from '@/store/authSlice/authApiService';
import {OTPCodeSchema} from '@/utils/SchemaValidation';
import {en} from '@/labels';
import {Colors, CustomTheme, Globaltypography} from '@/theme';
import {useTheme} from '@react-navigation/native';

export default function ConfirmSignUpScreen() {
  /*
   ** States
   */
  const {email, flowType}: {email: string; flowType: string} = useLocalSearchParams();
  console.log('🚀 ~ ConfirmSignUpScreen ~ email:', email);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [countDown, setCountDown] = useState<number>(59);
  const [resendCode, setResendCode] = useState<boolean>(true);
  const [validationError, setValidationError] = useState<undefined | ZodError>(undefined);
  const [resendLoading, setResendLoading] = useState(false);
  /*
   ** Hooks
   */
  const {colors} = useTheme() as CustomTheme;
  /*
   **   Lifecycle methods
   */
  useEffect(() => {
    // whenever screen is focused or email is changed, resend the signup code
    // This is useful when user comes back to this screen after entering wrong code
    // or when the email is changed in the params.
    // This ensures that the user always has a valid code to enter.
    if (email && flowType !== 'signUp') {
      resendSignupCode(false);
    }
  }, [email, flowType]);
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
  const confirmUser = async () => {
    try {
      setLoading(true);
      setValidationError(undefined);
      // validting inout data
      OTPCodeSchema.parse({confirmationCode: code});
      // confirm sign up
      await confirmSignup({confirmationCode: code, email});
    } catch (error) {
      console.log('🚀 ~ confirmUser ~ error:', error);

      if (error instanceof ZodError) {
        setValidationError(error); // 👈 Pass validation error to input
      }
    } finally {
      setLoading(false);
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
          {en.notRecCode}
          <AppText onPress={() => resendSignupCode()} presetStyle={'smallLabelBold'} presetColor={'textSecondary'}>
            {en.resendCode}
          </AppText>
        </AppText>
      );
    }
    // Show countdown timer
    return <Text style={$resendText(colors)}>{`Wait for 00:${countDown}`}</Text>;
  };
  /*
   ** resendSignupCode
   */
  const resendSignupCode = async (showToast?: boolean) => {
    try {
      setResendLoading(true);
      // resendig sign otp
      await resendConfirmationCode(email?.trim(), showToast);
      setResendCode(false);
    } catch (error) {
      console.log('🚀 ~ resendSignupCode ~ error:', error);
    } finally {
      setResendLoading(false);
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

  return (
    <AppScreen>
      <AppText transText={'enterYouOtp'} presetStyle={'heading'} />
      <AppText style={styles.headingLabelTextStyle} transText={'enterYouOtpLabel'} presetStyle={'headingDescription'} />

      <InputTextLabel
        onChangeText={setCode}
        textLable={'confirmationCode'}
        value={code}
        placeHolder='Enter your OTP'
        validationError={validationError}
        clearValidationError={handleClearValidationError}
        validationSchema={OTPCodeSchema}
        keyType={'number-pad'}
      />

      <AppButton title={'submit'} onPress={confirmUser} loading={loading} disabled={resendLoading} />
      {/* Render footer for resend code, loader, or countdown */}
      {renderFooter()}
    </AppScreen>
  );
}

const $resendText = (color: Colors) => {
  return {
    marginTop: normalizeHeight('base'),
    color: color.textTransparent,
    // alignSelf: 'flex-end',
    ...Globaltypography.smallLabelBold,
  };
};
const styles = StyleSheet.create({
  dontHaveAccountStyle: {
    marginTop: normalizeHeight('sm'),
    // alignSelf: 'flex-end',
    ...Globaltypography.smallLabel,
  },

  headingLabelTextStyle: {
    marginVertical: normalizeHeight('sm'),
  },
});
