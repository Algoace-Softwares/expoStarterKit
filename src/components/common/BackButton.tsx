import React from 'react';
import {useTheme} from '@react-navigation/native';
import {StyleSheet, TouchableOpacity, ViewStyle} from 'react-native';
import {SVG} from '../../assets';
import {Colors, CustomTheme} from '../../theme';
import {useRouter} from 'expo-router';
import {normalizeWidth} from '@/utils';

interface backBtnType {
  fillColor?: string;
  viewStyle?: ViewStyle;
  iconType?: 'back' | 'cross';
}

export default function BackButton(props: backBtnType): React.JSX.Element {
  /*
   ** Props
   */
  const {fillColor, viewStyle = {}, iconType = 'back'} = props;
  /*
   ** Hooks
   */
  const route = useRouter();
  const {colors} = useTheme() as CustomTheme;

  return (
    <TouchableOpacity style={[styles.mainViewStyle, $container(colors), viewStyle]} onPress={() => route.back()}>
      {iconType === 'back' ? (
        <SVG.BackIcon fill={fillColor || colors.black} />
      ) : (
        <SVG.CrossIcon fill={fillColor || colors.black} />
      )}
      {/* <AppIcon icon={'BackIcon'} color={colors.background} /> */}
    </TouchableOpacity>
  );
}
const $container = (colors: Colors): ViewStyle => {
  return {
    backgroundColor: colors?.background,
    alignSelf: 'flex-end',
    marginRight: normalizeWidth(10),
  };
};

const styles = StyleSheet.create({
  mainViewStyle: {
    alignItems: 'center',
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    marginLeft: normalizeWidth(18),
    // marginTop: normalizeHeight(21),
    width: 40,
  },
});
