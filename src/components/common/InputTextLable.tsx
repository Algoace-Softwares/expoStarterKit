import React, {useMemo, useState} from 'react';
import {
  KeyboardTypeOptions,
  StyleProp,
  StyleSheet,
  TextInput,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {SVG} from '../../assets';
import {TxKeyPath} from '../../i18n/types';
import {Colors, COLORS, CustomTheme} from '../../theme';
import AppText from './AppText';
import {normalizeHeight, normalizeWidth} from '@/utils';
import {ZodError, ZodSchema} from 'zod';
import {useAppStore} from '@/store';
import {useTheme} from '@react-navigation/core';

interface inputTextLabelType {
  textLable?: TxKeyPath;
  textInputStyle?: ViewStyle;
  textLabelStyle?: StyleProp<TextStyle>;
  editable?: boolean;
  viewStyle?: ViewStyle;
  onChangeText?: (text: string) => void;
  rightIconPress?: () => void;
  leftIconPress?: () => void;
  children?: React.JSX.Element;
  leftIcon?: boolean;
  rightIcon?: boolean;
  keyType?: KeyboardTypeOptions;
  placeHolder?: string;
  value: string | undefined;
  disableAutoCapitalize?: boolean;
  isPassword?: boolean;
  validationError?: ZodError;
  // New prop for real-time validation
  validationSchema?: ZodSchema;
  // Callback to notify parent when validation state changes
  clearValidationError?: (fieldName: string) => void;
}

export default function InputTextLabel(props: inputTextLabelType): React.JSX.Element {
  /*
   ** Props
   */
  const {
    textLable,
    textInputStyle = {},
    textLabelStyle = {},
    editable = true,
    viewStyle = {},
    onChangeText,
    rightIconPress,
    leftIconPress,
    children,
    leftIcon = false,
    rightIcon = false,
    keyType = 'default',
    placeHolder = '',
    value = '',
    disableAutoCapitalize = false,
    isPassword = false,
    validationError = undefined,
    validationSchema,
    clearValidationError,
  } = props;
  /*
   ** States
   */
  const [passSecure, setPassSecure] = useState<boolean>(true);
  const [realTimeError, setRealTimeError] = useState<string>('');
  /*
   ** Hooks
   */

  /*
   ** Gloable state
   */
  const theme = useAppStore(state => state.theme);
  const {colors} = useTheme() as CustomTheme;
  /*
   ** Functions
   */

  /**
   * Validates input value against the provided schema in real-time
   * @param inputValue - The current input value to validate
   */
  const validateRealTime = (inputValue: string) => {
    if (!validationSchema || !textLable) return;

    try {
      // Create a partial object with the current field
      const fieldData = {[textLable]: inputValue};

      // Validate the field using the schema
      validationSchema.parse(fieldData);

      // Clear error if validation passes
      setRealTimeError('');
      clearValidationError?.(textLable);
    } catch (error) {
      if (error instanceof ZodError) {
        // Find the specific error for this field
        const fieldError = error.issues.find(issue => issue.path[0] === textLable);

        if (fieldError) {
          setRealTimeError(fieldError.message);
        } else {
          setRealTimeError('');
          clearValidationError?.(textLable);
        }
      }
    }
  };
  /**
   * Handles text input changes with real-time validation
   * @param text - The new text value
   */
  const handleTextChange = (text: string) => {
    // Call the original onChangeText if provided
    onChangeText?.(text);

    // Perform real-time validation if schema is provided
    if (validationSchema) {
      validateRealTime(text);
    }
  };

  /**
   * Memoized error message based on validation errors and text label.
   * Only handles form-level validation errors, not real-time errors.
   * Logs the validation error and specific issue related to the text label.
   * Returns the error message if an issue is found for the given text label.
   * Otherwise, returns an empty string.
   */
  const formErrorMsg = useMemo(() => {
    // Return validation error from props (form-level validation)
    if (!validationError || !textLable) return '';
    console.log('🚀 ~ formErrorMsg ~ validationError:', validationError);
    // checking if error exists of this text label
    const issue = validationError.issues.find(issue => {
      return issue.path[0] === textLable;
    });
    console.log('🚀 ~ formErrorMsg ~ issue:', issue);
    // if issue exists then returing to show on the screen
    if (issue) return issue.message;
    return '';
  }, [validationError, textLable]);

  /**
   * Final error message that prioritizes real-time errors over form errors
   */
  const errorMsg = realTimeError || formErrorMsg;

  return (
    <View style={[styles.mainContStyle, viewStyle]}>
      <AppText transText={textLable} presetStyle={'smallLabelBold'} style={textLabelStyle} />

      <View style={[styles.inputStyle2, textInputStyle, $ViewStyle(colors, errorMsg)]}>
        {leftIcon ? (
          <TouchableOpacity style={styles.leftButtonStyle} onPress={leftIconPress}>
            {Array.isArray(children) ? children[0] : children}
          </TouchableOpacity>
        ) : null}
        <TextInput
          style={[styles.textInput2, $InputStyle(colors)]}
          editable={editable}
          allowFontScaling={false}
          // autoFocus={false}
          // cursorColor={COLORS.text}
          secureTextEntry={isPassword ? passSecure : false}
          keyboardType={keyType}
          placeholderTextColor={'rgba(137, 137, 137, 1)'}
          placeholder={placeHolder}
          value={value}
          onChangeText={handleTextChange}
          autoCapitalize={disableAutoCapitalize ? 'none' : 'sentences'}
          autoCorrect={false}
        />
        {/* {isPassword && (
          <TouchableOpacity style={styles.rightButtonStyle} onPress={() => setPassSecure(!passSecure)}>
            {passSecure ? (
              <SVG.EyeOffIcon fill={theme == 'dark' ? COLORS.white : COLORS.black} />
            ) : (
              <SVG.EyeOnIcon fill={theme == 'dark' ? COLORS.white : COLORS.black} />
            )}
          </TouchableOpacity>
        )} */}

        {isPassword && (
          <TouchableOpacity style={styles.rightButtonStyle} onPress={() => setPassSecure(!passSecure)}>
            {passSecure ? (
              theme === 'dark' ? (
                <SVG.EyeOffIconDark />
              ) : (
                <SVG.EyeOfficonLight />
              )
            ) : theme === 'dark' ? (
              <SVG.EyeOnIconDark />
            ) : (
              <SVG.EyeOnIconLight />
            )}
          </TouchableOpacity>
        )}

        {rightIcon && !isPassword ? (
          <TouchableOpacity style={styles.rightButtonStyle} onPress={rightIconPress}>
            {Array.isArray(children) ? children[1] : children}
          </TouchableOpacity>
        ) : null}
      </View>
      {errorMsg !== '' && (
        <AppText style={styles.errorMsg} presetStyle={'error'} presetColor={'error'}>
          {errorMsg}
        </AppText>
      )}
    </View>
  );
}
/*
 ** This style approach is used for synamic styles
 */
// for dynamic text color in text input
const $InputStyle = (colors: Colors): StyleProp<TextStyle> => {
  return {
    color: colors.InputTextColor,
  };
};
// border synamic bordercolor
const $ViewStyle = (colors: Colors, isError?: string): StyleProp<TextStyle> => {
  return {
    borderColor: isError ? colors.error : colors.border,
  };
};

/*
 ** Styles
 */
const styles = StyleSheet.create({
  inputStyle2: {
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: COLORS.border,
    borderWidth: 1,
    flexDirection: 'row',
    height: normalizeHeight(60),
    marginTop: normalizeHeight(5),
    width: '100%',
    borderRadius: 10,
  },
  leftButtonStyle: {marginRight: normalizeWidth(10)},
  mainContStyle: {
    alignSelf: 'center',
    width: '100%',
    marginBottom: normalizeHeight(12),
  },

  rightButtonStyle: {
    alignItems: 'flex-end',
    height: normalizeHeight(40),
    justifyContent: 'center',
    position: 'absolute',
    right: 10,
    width: normalizeWidth(50),
  },
  textInput2: {
    flex: 1,
    paddingLeft: 10,
    paddingRight: 30,
    textAlignVertical: 'center',
    paddingVertical: 15,
    // backgroundColor: 'red',
  },
  errorMsg: {
    // paddingTop: normalizeHeight(12),
  },
});
