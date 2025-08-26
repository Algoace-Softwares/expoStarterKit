import React, {useMemo} from 'react';
import {ActivityIndicator, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle} from 'react-native';
import AppText from './AppText';
import {COLORS, CustomTheme, SPACING} from '@/theme';
import {SVG} from '@/assets';
import {useAppStore} from '@/store';
import {ZodError} from 'zod';
import {TxKeyPath} from '@/i18n/types';
import {normalizeHeight, normalizeWidth} from '@/utils';
import {useTheme} from '@react-navigation/native';

interface FileUploadBoxProps {
  onPress: () => void;
  label?: string;
  textLable?: TxKeyPath;
  acceptedTypes?: string;
  uploaded?: boolean;
  loading?: boolean;
  validationError?: ZodError;
  textLabelStyle?: TextStyle;
  viewStyle?: ViewStyle;
}

export default function FileUploadBox(props: FileUploadBoxProps) {
  /*
   ** props
   */
  const {
    onPress,
    label = 'Select your file',
    acceptedTypes = 'png, pdf, jpg, docx accepted',
    uploaded = false,
    loading = false,
    validationError,
    textLable,
    textLabelStyle = {},
    viewStyle = {},
  } = props;
  /*
   ** Hooks
   */
  /*
   ** Gloable state
   */
  const theme = useAppStore(state => state.theme);
  const {colors} = useTheme() as CustomTheme;
  /**
   * Memoized error message based on validation errors and text label.
   * Logs the validation error and specific issue related to the text label.
   * Returns the error message if an issue is found for the given text label.
   * Otherwise, returns an empty string.
   */
  const errorMsg = useMemo(() => {
    // returinig empty string
    if (!validationError || !textLable) return '';
    console.log('🚀 ~ errorMsg ~ validationError:', validationError);
    // checking if error exists of this text label
    const issue = validationError.issues.find(issue => {
      return issue.path[0] === textLable;
    });
    console.log('🚀 ~ errorMsg ~ issue:', issue);
    // if issue exists then returing to show on the screen
    if (issue) return issue.message;
    return '';
  }, [validationError, textLable]);

  /**
   * Renders the content inside the upload box based on loading and uploaded state.
   * - Shows only ActivityIndicator if loading
   * - Shows uploaded icon and text if uploaded
   * - Shows upload icon and label otherwise
   */
  const renderUploadContent = () => {
    // showing loading indicator if loading is true
    if (loading) {
      return <ActivityIndicator size='large' color={colors.primary} />;
    }
    // showing uploaded icon and text if uploaded is true
    if (uploaded) {
      return (
        <>
          <SVG.GreenTick fill='#2ecc40' width={normalizeHeight(42)} height={normalizeHeight(42)} />
          <AppText
            presetStyle='labelSemiBold'
            presetColor='textSecondary'
            style={styles.labelStyle}
            transText={'documentUploaded'}
          />
        </>
      );
    }
    // showing upload icon and label otherwise
    return (
      <>
        {theme === 'dark' ? <SVG.UploadIconLight /> : <SVG.UploadIcon />}
        <AppText presetStyle='labelSemiBold' presetColor='textSecondary' style={styles.labelStyle}>
          {label}
        </AppText>
        <AppText presetColor='textTransparent'>{acceptedTypes}</AppText>
      </>
    );
  };

  return (
    <View style={[styles.mainContStyle, viewStyle]}>
      <AppText
        transText={textLable}
        presetStyle='subHeading'
        style={[{marginBottom: normalizeHeight('xxs')}, textLabelStyle]}
        presetColor={'textSecondary'}
      />
      <TouchableOpacity style={styles.container} onPress={onPress} disabled={loading}>
        {renderUploadContent()}
      </TouchableOpacity>
      {errorMsg !== '' && (
        <AppText presetStyle={'error'} presetColor={'error'}>
          {errorMsg}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: normalizeWidth(1),
    borderColor: COLORS.border,
    borderRadius: SPACING.sm,
    height: normalizeHeight(150),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalizeHeight('xs'),
  },
  labelStyle: {
    marginVertical: normalizeHeight(6),
  },
  mainContStyle: {
    alignSelf: 'center',
    width: '100%',
    marginBottom: normalizeHeight('xs'),
  },
});
