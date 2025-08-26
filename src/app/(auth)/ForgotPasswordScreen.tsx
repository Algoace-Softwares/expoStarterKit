import React, {useState} from 'react';
import {StyleSheet} from 'react-native';
import {AppButton, AppScreen, AppText, InputTextLabel} from '@/components';
import {useRouter} from 'expo-router';
import {ZodError} from 'zod';
import {en} from '@/labels';
import {normalizeHeight} from '@/utils';
import {emailSchema} from '@/utils/SchemaValidation';
import {forgotPassword} from '@/store/authSlice/authApiService';
import {SPACING} from '@/theme';

export default function ForgotPasswordScreen() {
  /*
   ** States
   */
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState<undefined | ZodError>(undefined);

  /*
   * Hooks
   */
  /*
   * Functions
   */

  /*
   *  Btn press to make user Login
   */
  const sendCode = async () => {
    try {
      setLoading(true);
      setValidationError(undefined);
      // parsing user data for validation checks
      emailSchema?.parse({email});
      // sigining user
      await forgotPassword(email?.trim());
    } catch (error) {
      console.log('🚀 ~ handleSignIn ~ error:', error);
      // If zod error then saving it to show below text input
      if (error instanceof ZodError) {
        setValidationError(error);
      }
    } finally {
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

  return (
    <AppScreen>
      <AppText style={{paddingTop: SPACING.base}} transText={'forgotPasswordBold'} presetStyle={'heading'} />
      <AppText
        style={styles.headingLabelTextStyle}
        transText={'forgotPasswordLable'}
        presetStyle={'headingDescription'}
      />

      <InputTextLabel
        placeHolder='Enter your email address'
        onChangeText={setEmail}
        textLable={'email'}
        value={email}
        validationError={validationError}
        clearValidationError={handleClearValidationError}
        validationSchema={emailSchema}
      />

      <AppButton title={'submit'} onPress={sendCode} loading={loading} />

      <AppText style={styles.dontHaveAccountStyle} presetStyle={'smallLabel'} presetColor={'textTransparent'}>
        {en.rememberPass}
        <AppText onPress={() => router.back()} presetStyle={'smallLabelBold'} presetColor={'textSecondary'}>
          {en.signin}
        </AppText>
      </AppText>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  dontHaveAccountStyle: {
    marginTop: normalizeHeight('sm'),
  },

  headingLabelTextStyle: {
    marginVertical: normalizeHeight('sm'),
  },
});
