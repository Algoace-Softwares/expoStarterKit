import React from 'react';
import {ActivityIndicator, StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {COLORS, CustomTheme} from '../../theme';
import {useTheme} from '@react-navigation/native';
// App Imports

export default function Loading(props: loadingType) {
  /*
   ** Destructring props
   */
  const {fullScreen = false, size = 'large', containerStyle} = props;
  /*
   ** Hooks
   */
  const {colors} = useTheme() as CustomTheme;

  return (
    <View style={[fullScreen ? styles.mainStyle : null, containerStyle]}>
      <ActivityIndicator color={colors.loaderPrimary} size={size} />
    </View>
  );
}

const styles = StyleSheet.create({
  mainStyle: {
    alignItems: 'center',
    backgroundColor: COLORS.background,
    flex: 1,
    justifyContent: 'center',
  },
});

interface loadingType {
  fullScreen: boolean;
  size?: 'small' | 'large';
  containerStyle?: StyleProp<ViewStyle>;
}
