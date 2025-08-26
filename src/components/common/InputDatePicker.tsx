import {StyleSheet, View, TouchableOpacity, ViewStyle, StyleProp, TextStyle} from 'react-native';
import React, {useMemo, useState} from 'react';
import {SVG} from '../../assets';
import {COLORS, CustomTheme} from '../../theme';
import AppText from './AppText';
import {TxKeyPath} from '../../i18n/types';
import {normalizeHeight, normalizeWidth} from '@/utils';
import {ZodError} from 'zod';
import DatePickerModal from '../modals/DatePickerModal';
import {useAppStore} from '@/store';
import {useTheme} from '@react-navigation/core';

interface InputDatePickerType {
  textLable: TxKeyPath;
  textInputStyle?: ViewStyle;
  textLabelStyle?: StyleProp<TextStyle>;
  viewStyle?: ViewStyle;
  onPressDate: (data: Date) => void;
  calenderIcon?: boolean;
  value: Date | null;
  validationError?: ZodError;
  isDOB?: boolean;
  name?: string;
  clearValidationError?: (fieldName: string) => void;
}

export default function InputDatePicker(props: InputDatePickerType): React.JSX.Element {
  /*
   ** Props
   */
  const {
    textLable,
    textInputStyle = {},
    textLabelStyle = {},
    viewStyle = {},
    onPressDate,
    calenderIcon = false,
    validationError,
    value = new Date(),
    isDOB,
    name,
    clearValidationError,
  } = props;
  /*
   ** States
   */
  const [datePickerModal, setDatePickerModal] = useState(false);
  /*
   ** Global state
   */
  const theme = useAppStore(state => state.theme);
  console.log('value value', value);
  const {colors} = useTheme() as CustomTheme;

  /*
   ** redering date for display / formatting date for to display
   */
  const renderDateToDisplay = () => {
    if (value) {
      const tempDate = new Date(value);
      return (
        <AppText presetStyle={'smallLabel'} presetColor={'textSecondary'}>
          {(() => {
            const date = new Date(tempDate);
            date.setDate(date.getDate() - 1);
            return date.toLocaleDateString('en-US');
          })()}
        </AppText>
      );
    } else {
      return (
        <AppText presetStyle={'smallLabel'} presetColor={'textTransparent'}>
          {(() => {
            const date = new Date();
            date.setDate(date.getDate() - 1);
            return date.toLocaleDateString();
          })()}
        </AppText>
      );
    }
  };
  /**
   * Memoized error message based on validation errors and text label.
   * Logs the validation error and specific issue related to the text label.
   * Returns the error message if an issue is found for the given text label.
   * Otherwise, returns an empty string.
   */
  const errorMsg = useMemo(() => {
    // returinig empty string
    if (!validationError || !name) return '';
    console.log('🚀 ~ errorMsg ~ validationError:', validationError);
    // checking if error exists of this text label
    const issue = validationError.issues.find(issue => {
      return issue.path[0] === name;
    });
    console.log('🚀 ~ errorMsg ~ issue:', issue);
    // if issue exists then returing to show on the screen
    if (issue) return issue.message;
    return '';
  }, [validationError, name]);

  return (
    <TouchableOpacity style={[styles.mainContStyle, viewStyle]} onPress={() => setDatePickerModal(true)}>
      <AppText
        transText={textLable}
        presetStyle={'smallLabel'}
        style={textLabelStyle}
        presetColor={'textTransparent'}
      />

      <View
        style={[
          styles.inputStyle2,
          textInputStyle,
          errorMsg ? {borderColor: COLORS.error} : {borderColor: colors.border},
        ]}>
        {renderDateToDisplay()}
        {calenderIcon && theme === 'dark' ? <SVG.CalenderLightIcon /> : <SVG.CalenderIcon />}
      </View>

      {errorMsg !== '' && (
        <AppText presetStyle={'error'} presetColor={'error'}>
          {errorMsg}
        </AppText>
      )}

      <DatePickerModal
        visible={datePickerModal}
        setVisible={setDatePickerModal}
        onSelectedDate={(date: Date) => {
          onPressDate(date);
          clearValidationError?.(name || '');
        }}
        value={value ?? new Date()} // Always pass a valid Date object!
        isDOB={isDOB} // ✅ Pass down
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  inputStyle2: {
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 10,
    borderWidth: normalizeWidth(1.5),
    flexDirection: 'row',
    minHeight: normalizeHeight(60),
    justifyContent: 'space-between',
    marginTop: normalizeHeight(5),
    width: '100%',
    paddingHorizontal: normalizeWidth(10),
  },
  mainContStyle: {
    alignSelf: 'center',
    width: '100%',
    marginBottom: normalizeHeight('xs'),
  },
});
