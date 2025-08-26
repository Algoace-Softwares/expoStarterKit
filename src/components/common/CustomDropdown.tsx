import { useTheme } from '@react-navigation/native';
import React, { JSX } from 'react';
import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';
import { COLORS, CustomTheme, Globaltypography, WIDTH } from '../../theme';
import AppText from './AppText';

interface inputTextLabelType {
  textInputStyle?: ViewStyle;
  viewStyle?: ViewStyle;
  rightIconPress?: () => void;
  leftIconPress?: () => void;
  children?: JSX.Element;
  leftIcon?: boolean;
  rightIcon?: boolean;
  title?: string;
  isPassword?: boolean;
  leftIconStyle?: ViewStyle;
}

export default function InputTextLabel(props: inputTextLabelType): JSX.Element {
  /*
   ** Props
   */
  const {
    textInputStyle = {},
    viewStyle = {},
    rightIconPress,
    leftIconPress,
    children,
    leftIcon = false,
    rightIcon = false,
    title = '',
    isPassword = false,
    leftIconStyle,
  } = props;
  /*
   ** States
   */
  /*
   ** Hooks
   */

  const {colors} = useTheme() as CustomTheme;

  const styles = StyleSheet.create({
    inputStyle2: {
      alignItems: 'center',
      alignSelf: 'center',
      borderColor: colors.buttonLight,
      borderRadius: 6,
      borderWidth: 0.5,
      elevation: 5,
      flexDirection: 'row',
      height: 50,
      marginTop: 10,
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,

      shadowRadius: 3.84,

      width: '100%',
    },
    leftButtonStyle: {marginRight: 10},
    mainContStyle: {
      alignSelf: 'center',
      marginTop: 15,
      width: WIDTH - 40,
    },

    rightButtonStyle: {
      alignItems: 'flex-end',
      height: 40,
      justifyContent: 'center',
      position: 'absolute',
      right: 10,
      width: 50,
    },

    textInput2: {
      height: '100%',
      paddingLeft: 10,
    },
  });

  return (
    <View style={[styles.mainContStyle, viewStyle]}>
      <TouchableOpacity activeOpacity={0.8} onPress={leftIconPress} style={[styles.inputStyle2, textInputStyle]}>
        {leftIcon ? (
          <>
            <View style={[styles.leftButtonStyle, leftIconStyle]}>
              {Array.isArray(children) ? children[0] : children}
            </View>
            {/* <SVG.VerticalSeparator fill='red' stroke='red' /> */}
          </>
        ) : null}
        <View style={styles.textInput2} />
        <View style={{right:10}}>
          <AppText textColor={COLORS.black} style={Globaltypography.button}>
            {title}
          </AppText>
        </View>
        {rightIcon && !isPassword ? (
          <TouchableOpacity onPress={rightIconPress} style={styles.rightButtonStyle}>
            {Array.isArray(children) ? children[1] : children}
          </TouchableOpacity>
        ) : null}
      </TouchableOpacity>
    </View>
  );
}
