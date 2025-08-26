import {View, ViewStyle} from 'react-native';
import React from 'react';
import {Colors, CustomTheme} from '../../theme';
import {useTheme} from '@react-navigation/native';

export default function Divider(props: DividerType): React.JSX.Element {
  /*
   ** destructring props
   */
  const {veiwStyle2 = {}} = props;
  /*
   ** Hooks
   */
  const {colors} = useTheme() as CustomTheme;

  return <View style={[$viewStyle(colors), veiwStyle2]} />;
}
const $viewStyle = (colors: Colors) => {
  return {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  };
};

interface DividerType {
  veiwStyle2?: ViewStyle;
}
