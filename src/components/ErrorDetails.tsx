import React, {ErrorInfo, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import AppButton from './common/AppButton';
import {en} from '../labels';
import {AppScreen, AppText, InputTextLabel} from '.';
import {normalizeHeight} from '@/utils';
import {SPACING} from '@/theme';

export interface ErrorDetailsProps {
  error: Error;
  errorInfo: ErrorInfo | null;
  resetError(): void;
}
/**
 * Renders the error details screen.
 * @param {ErrorDetailsProps} props - The props for the `ErrorDetails` component.
 * @returns {JSX.Element} The rendered `ErrorDetails` component.
 */
const ErrorDetails = (props: ErrorDetailsProps) => {
  // destructring props
  const {error, resetError, errorInfo} = props;
  console.log('🚀 ~ CustomError ~ error:', error);

  const [copiedText, setCopiedText] = useState('');

  /*
   ** Function
   */
  /*
   ** Reseting to render the whole app
   */
  const resetingState = () => {
    resetError();
  };

  return (
    <AppScreen preset={'scroll'} style={styles.container}>
      <AppText presetStyle={'largeHeading'} transText={'oops'} />
      <AppText presetStyle={'heading'}>{en.errorBoundaryLable}</AppText>
      <AppText>{error?.message || 'No error message'}</AppText>
      <AppText>{errorInfo?.componentStack || 'No error info'}</AppText>

      <AppButton title={'tryAgain'} onPress={resetingState} />
      <InputTextLabel
        placeHolder={error?.message}
        onChangeText={setCopiedText}
        value={error?.message}
        // validationError={validationError}
      />
      <InputTextLabel
        placeHolder={errorInfo?.componentStack}
        onChangeText={setCopiedText}
        value={errorInfo?.componentStack}
        // validationError={validationError}
      />
      <InputTextLabel
        placeHolder={errorInfo}
        onChangeText={setCopiedText}
        value={errorInfo}
        // validationError={validationError}
      />
      {/* <AppButton title={'Copy '} onPress={() => {}} /> */}
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: normalizeHeight(SPACING.xl),
    paddingHorizontal: normalizeHeight(SPACING.lg),
  },
});

export default ErrorDetails;
