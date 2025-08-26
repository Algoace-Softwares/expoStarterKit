import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {AppButton, AppScreen, AppText, Divider, InputDatePicker, InputTextLabel} from '@/components';
import {en} from '@/labels';
import {signUp} from '@/store/authSlice/authApiService';
import {normalizeHeight, normalizeWidth} from '@/utils';
import {UserSignup, emailSchema, signUpPasswordSchema} from '@/utils/SchemaValidation';
import {useRouter} from 'expo-router';
import {ZodError} from 'zod';
import {SVG} from '@/assets';
import {CustomTheme, Globaltypography} from '@/theme';
import {useTheme} from '@react-navigation/native';

export default function SignUpScreen() {
  /*
   ** States
   */
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState<undefined | ZodError>(undefined);
  const [dateOfBirth, setDateOfBirth] = useState<Date | null>(null);
  /*
   ** Global state
   */

  /*
   ** Hooks
   */
  const router = useRouter();
  const {colors} = useTheme() as CustomTheme;

  /*
   * Functions
   */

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

  /*
   *  Btn press to make user Login
   */
  const handleSignUp = async () => {
    try {
      setLoading(true);
      setValidationError(undefined);

      // parsing user data for validation checks
      UserSignup.parse({
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        dob: dateOfBirth,
      });
      // sigining user

      await signUp(firstName.trim(), lastName.trim(), email.trim(), password.trim(), dateOfBirth as Date);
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

  return (
    <AppScreen preset='scroll'>
      <AppText style={{marginTop: normalizeHeight('xl')}} transText={'signUp'} presetStyle={'heading'} />
      <AppText
        style={{marginBottom: normalizeHeight('xl')}}
        transText={'signUpLabel'}
        presetStyle={'headingDescription'}
      />
      <InputTextLabel
        textLable={'firstName'}
        placeHolder='Enter your first name'
        onChangeText={setFirstName}
        value={firstName}
        validationError={validationError}
        clearValidationError={handleClearValidationError}
      />
      <InputTextLabel
        textLable={'lastName'}
        placeHolder='Enter your last name'
        onChangeText={setLastName}
        value={lastName}
        validationError={validationError}
        clearValidationError={handleClearValidationError}
      />
      <InputDatePicker
        calenderIcon={true}
        name='dob'
        textLable='dob'
        value={dateOfBirth}
        onPressDate={date => setDateOfBirth(date)}
        validationError={validationError}
        isDOB={true}
        clearValidationError={handleClearValidationError}
      />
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
        validationSchema={signUpPasswordSchema}
        clearValidationError={handleClearValidationError}
      />
      <InputTextLabel
        placeHolder='Enter your password'
        textLable={'confirmPassword'}
        onChangeText={setConfirmPassword}
        value={confirmPassword}
        isPassword={true}
        validationError={validationError}
        validationSchema={signUpPasswordSchema}
        clearValidationError={handleClearValidationError}
      />

      <AppButton title={'signUp'} onPress={handleSignUp} loading={loading} />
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
        {en.alreadyAcc}
        <AppText onPress={() => router.back()} presetStyle={'smallLabelBold'} presetColor={'textDark'}>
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
  socialLoginContainer: {
    // marginTop: normalizeHeight('xxl'),
    marginVertical: normalizeHeight('sm'),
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
    // gap: normalizeWidth('sm'),
  },

  socialButtonStyle: {
    width: '47%',
  },
});
