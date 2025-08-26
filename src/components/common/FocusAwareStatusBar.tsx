import {StatusBar, StatusBarStyle} from 'react-native';
import React from 'react';
import {useIsFocused, useTheme} from '@react-navigation/native';
import {CustomTheme} from '../../theme';

export default function FocusAwareStatusBar(props: FocusAwareStatusBarType): React.JSX.Element | null {
  /*
   ** Props
   */
  const {barStyle = 'default', backgroundColor = '', translucent = false} = props;
  /*
   ** Hooks
   */
  const isFocused = useIsFocused();
  const {colors} = useTheme() as CustomTheme;

  return isFocused ? (
    <StatusBar translucent={translucent} barStyle={barStyle} backgroundColor={backgroundColor || colors.background} />
  ) : null;
}

interface FocusAwareStatusBarType {
  barStyle?: StatusBarStyle;
  backgroundColor?: string;
  translucent?: boolean;
}
