import React, {useState} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {AppButton, AppScreen, AppText, Divider, InputTextLabel} from '@/components';
import {useRouter} from 'expo-router';
import {ZodError} from 'zod';
import {en} from '@/labels';
import {signIn} from '@/store/authSlice/authApiService';
import {Globaltypography, SPACING} from '@/theme';
import {normalizeHeight, normalizeWidth} from '@/utils';
import {emailSchema, loginPasswordSchema, loginUserSchema} from '@/utils/SchemaValidation';
import {useTheme} from '@react-navigation/native';
import {CustomTheme} from '@/theme';
import {SVG} from '@/assets';

export default function SignInScreen() {
  /*
   ** States
   */
  const router = useRouter();
  const {colors} = useTheme() as CustomTheme;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState<undefined | ZodError>(undefined);

  /*
   * Hooks
   *
  /*
   * Functions
   */

  /*
   *  Btn press to make user Login
   */
  const handleSignIn = async () => {
    try {
      setLoading(true);
      setValidationError(undefined);

      // parsing user data for validation checks
      loginUserSchema?.parse({email, password: password?.trim()});
      // sigining user
      await signIn(email?.trim(), password?.trim());
      setLoading(false);
    } catch (error: unknown | ZodError) {
      console.log('🚀 ~ handleSignIn ~ error:', error);
      setLoading(false);
      // If zod error then saving it to show below text input
      if (error instanceof ZodError) {
        setValidationError(error);
      }
    } finally {
      setLoading(false);
    }
  };
  /*
   ** clearing the validation error for the specific field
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
      <AppText style={{paddingTop: SPACING.base}} transText={'signInTitle'} presetStyle={'heading'} />
      <AppText style={styles.headingLabelTextStyle} transText={'signInLabel'} presetStyle={'headingDescription'} />

      <InputTextLabel
        placeHolder='Enter your email address'
        onChangeText={setEmail}
        textLable={'email'}
        value={email}
        disableAutoCapitalize={true}
        keyType={'email-address'}
        validationError={validationError}
        validationSchema={emailSchema}
        clearValidationError={handleClearValidationError}
      />

      <InputTextLabel
        placeHolder='Enter your password'
        textLable={'password'}
        onChangeText={setPassword}
        value={password}
        isPassword={true}
        validationError={validationError}
        validationSchema={loginPasswordSchema}
        clearValidationError={handleClearValidationError}
      />

      <TouchableOpacity style={styles.buttonStyle} onPress={() => router.push('/ForgotPasswordScreen')}>
        <AppText transText={'forgotPassword'} presetStyle={'smallLabelBold'} />
      </TouchableOpacity>

      <AppButton title={'signin'} onPress={handleSignIn} loading={loading} />

      {/* Social Login Section */}
      <View style={styles.socialLoginContainer}>
        <View style={styles.dividerContainer}>
          <Divider />
          <AppText style={styles.orContinueText} presetStyle={'smallLabel'} presetColor={'textTransparent'}>
            {en.orContinueWith}
          </AppText>
          <Divider />
        </View>
      </View>
      <View style={styles.socialButtonsContainer}>
        <AppButton
          title={'google'}
          onPress={() => console.log('Google login pressed')}
          btnColor={'white'}
          btnStyle={styles.socialButtonStyle}
          textStyle={{color: colors.text, ...Globaltypography.smallLabelBold}}
          RightChild={<SVG.googleLogo />}
        />
        <AppButton
          title={'apple'}
          onPress={() => console.log('Apple login pressed')}
          btnStyle={styles.socialButtonStyle}
          btnColor={'white'}
          textStyle={{color: colors.text, ...Globaltypography.smallLabelBold}}
          RightChild={<SVG.appleLogo />}
        />
      </View>
      <AppText style={styles.dontHaveAccountStyle} presetStyle={'smallLabel'} presetColor={'textTransparent'}>
        {en.dontHaveAcc}
        <AppText
          onPress={() => router.navigate('/SignUpScreen')}
          presetStyle={'smallLabelBold'}
          presetColor={'textDark'}>
          {en.signUp}
        </AppText>
      </AppText>
    </AppScreen>
  );
}
/*
 * Styles
 */
const styles = StyleSheet.create({
  dontHaveAccountStyle: {
    marginTop: normalizeHeight('xl'),
    alignSelf: 'center',
  },

  buttonStyle: {
    alignSelf: 'flex-end',
    paddingLeft: normalizeWidth('base'),
    marginBottom: normalizeHeight('sm'),
  },

  headingLabelTextStyle: {
    marginVertical: normalizeHeight('sm'),
    marginBottom: normalizeHeight('xxl'),
  },

  socialLoginContainer: {
    marginTop: normalizeHeight('xl'),
    marginBottom: normalizeHeight('sm'),
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: normalizeHeight('sm'),
  },

  orContinueText: {
    marginHorizontal: normalizeWidth('sm'),
  },

  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  socialButtonStyle: {
    width: '47%',
  },
});
