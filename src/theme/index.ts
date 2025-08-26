import {Appearance, Dimensions} from 'react-native';
import {DARK_COLORS, DEFAULT_COLORS} from './colors';
import {DarkTheme as _DarkTheme, DefaultTheme, Theme} from '@react-navigation/native';
import {useAppStore} from '@/store';

export * from './spacing';
export * from './colors';
export * from './typography';
export * from './timing';

export const {width: WIDTH, height: HEIGHT} = Dimensions.get('screen');

/*
 ** Returning theme based on user theme selection
 */
function getTheme() {
  const colorScheme = Appearance.getColorScheme();
  return colorScheme === 'dark' ? DEFAULT_COLORS : DEFAULT_COLORS;
}

export const COLORS = getTheme();
/*
 ** Type of colors merge with navigation color
 */
export type Colors = typeof COLORS;
/*
 ** Custome theme for adding new colors into it
 */
export type CustomTheme = Theme & {
  colors: Colors;
};
/*
 ** Hooks user to render colors object when ever theme gets changes
 */
export function useThemeConfig() {
  // TODO: add a deafult system them methods also
  /*
   ** Getting color schema for checking is light or dark
   */

  const theme = useAppStore(state => state.theme);

  // Construncting theme
  const DarkTheme = {
    ..._DarkTheme,
    colors: {
      ...DARK_COLORS,
    },
  };
  const LightTheme = {
    ...DefaultTheme,
    colors: {
      ...DEFAULT_COLORS,
    },
  };
  /*
   ** Return statementp
   */

  if (theme == 'light') {
    return LightTheme;
  } else if (theme == 'dark') {
    return DarkTheme;
  } else {
    return LightTheme;
  }
}
