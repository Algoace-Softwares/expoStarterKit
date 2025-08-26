import {useTheme} from '@react-navigation/native';
import React from 'react';
import {ActivityIndicator, StyleProp, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle} from 'react-native';
import {TxKeyPath} from '../../i18n/types';
import {Colors, CustomTheme, SPACING} from '../../theme';
import AppText from './AppText';
import {normalizeHeight} from '@/utils';

export default function AppButton(props: appBtnType) {
  /*
   ** Props
   */
  const {
    title = '',
    onPress,
    disabled = false,
    loading = false,
    loadingColor,
    btnStyle = {},
    textStyle = {},
    activeOpacity = 0.8,
    RightChild = null,
    leftChild = null,
    btnColor = '',
  } = props;
  /*
   ** Hooks
   */
  // getting colors
  const {colors} = useTheme() as CustomTheme;

  /*
   ** Constructing style for text
   */
  const btnContainerStyle: StyleProp<ViewStyle> = [
    $defaultBtnStyle(colors),
    btnColor && {backgroundColor: colors[btnColor]},
    btnStyle,
  ];

  return (
    <TouchableOpacity
      disabled={loading || disabled}
      activeOpacity={activeOpacity}
      onPress={onPress}
      style={btnContainerStyle}>
      {RightChild && <View style={styles.childrenViewStyle}>{RightChild}</View>}
      {title && (
        <AppText
          style={textStyle}
          numberOfLines={1}
          presetStyle={'button'}
          presetColor={'textSecondary'}
          transText={title}
        />
      )}
      {leftChild && <View style={styles.childrenViewStyle}>{leftChild}</View>}

      {loading && <ActivityIndicator color={loadingColor || colors.background} style={styles.loading} size={'small'} />}
    </TouchableOpacity>
  );
}
/*
 ** This style approach is used for dynamic styles
 */
const $defaultBtnStyle = (colors: Colors): ViewStyle => {
  return {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.button,
    borderRadius: SPACING.sm - 2,
    flexDirection: 'row',
    marginVertical: normalizeHeight('xs'),
    // height: buttonHeight,
    height: normalizeHeight('xxl'),
    justifyContent: 'center',
    width: '100%',
    shadowColor: 'rgba(37, 62, 167, 0.48)',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.48,
    shadowRadius: 2,

    elevation: 2, // For Android
  };
};

const styles = StyleSheet.create({
  childrenViewStyle: {
    marginRight: SPACING.md,
  },

  loading: {
    marginLeft: SPACING.xs,
  },
});

interface appBtnType {
  title: TxKeyPath;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  loadingColor?: string;
  btnStyle?: ViewStyle;
  textStyle?: TextStyle;
  activeOpacity?: number;
  RightChild?: React.JSX.Element | null;
  leftChild?: React.JSX.Element | null;
  smallBtn?: boolean;

  btnColor?: keyof Colors;
}
