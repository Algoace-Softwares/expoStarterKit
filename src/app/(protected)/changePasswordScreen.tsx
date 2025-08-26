import React, {useEffect, useState} from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {AppButton, AppScreen, AppText, InputTextLabel} from '@/components';
import {useRouter} from 'expo-router';
import {ZodError} from 'zod';
import {normalizeFont, normalizeHeight, normalizeWidth} from '@/utils';
import {changePasswordSchema} from '@/utils/SchemaValidation';
import {SVG} from '@/assets';
import {changePassword} from '@/store/authSlice/authApiService';
import {COLORS} from '@/theme';

export default function ChangePasswordScreen() {
  /*
   ** Routes
   */
  const router = useRouter();
  /*
   ** States
   */
  const [loading, setLoading] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState<undefined | ZodError>(undefined);

  /*
   * Hooks
   */
  useEffect(() => {
    return () => {
      setValidationError(undefined);
    };
  }, []);
  /*
   * Functions
   */
  /*
   ** changing user password
   */
  const handleChangePassword = async () => {
    try {
      setLoading(true);
      setValidationError(undefined);

      // ✅ Validate Zod
      changePasswordSchema.parse({
        currentPassword: oldPassword,
        newPassword: newPassword,
        confirmNewPassword: confirmPassword,
      });

      // ✅ Call helper — no parse inside helper!
      await changePassword(oldPassword?.trim(), newPassword?.trim());

      router.back();
    } catch (error: ZodError | unknown) {
      console.log('🚀 ~ handleChangePassword ~ error:', error);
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
    <AppScreen preset='scroll'>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtnStyle}>
        <SVG.BackIconSVG />
      </TouchableOpacity>
      <AppText transText={'changePassword'} style={styles.headingTextStyle} presetStyle={'heading'} />
      <AppText style={styles.headingLabelTextStyle} transText={'changePasswordLabel'} />

      <InputTextLabel
        placeHolder='Enter your old password'
        textLable={'currentPassword'} // ✅ match Zod key
        onChangeText={setOldPassword}
        value={oldPassword}
        isPassword={true}
        validationError={validationError}
        clearValidationError={handleClearValidationError}
        validationSchema={changePasswordSchema}
      />

      <InputTextLabel
        placeHolder='Enter your new password'
        textLable={'newPassword'} // ✅ match Zod key
        onChangeText={setNewPassword}
        value={newPassword}
        isPassword={true}
        validationError={validationError}
        clearValidationError={handleClearValidationError}
        validationSchema={changePasswordSchema}
      />

      <InputTextLabel
        placeHolder='Enter your confirm password'
        textLable={'confirmNewPassword'} // ✅ match Zod key
        onChangeText={setConfirmPassword}
        value={confirmPassword}
        isPassword={true}
        validationError={validationError}
        clearValidationError={handleClearValidationError}
        validationSchema={changePasswordSchema}
      />

      <AppButton title={'save'} onPress={handleChangePassword} loading={loading} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  headingLabelTextStyle: {
    marginTop: normalizeHeight(10),
    fontWeight: '400',
    fontSize: normalizeFont(12),
  },
  headingTextStyle: {
    marginTop: 44,
  },
  backBtnStyle: {
    left: normalizeWidth(20),
    top: normalizeHeight(70),
    position: 'absolute',
    width: normalizeHeight(35),
    height: normalizeHeight(35),
    backgroundColor: COLORS.white,
    borderRadius: 30,
    right: normalizeWidth(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
