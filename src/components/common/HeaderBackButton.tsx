import React from 'react';
import {View, TouchableOpacity, StyleSheet, ViewStyle} from 'react-native';
import AppText from './AppText';
import {Globaltypography, SPACING} from '@/theme';
import {TxKeyPath} from '@/i18n/types';
import {normalizeHeight} from '@/utils';

interface HeaderBackButtonProps {
  title: string;
  hasSVG?: boolean;
  svgIcon?: React.ReactNode;
  onBackPress?: () => void;
  extraStyle?: ViewStyle; // <-- Added prop
  svgIconExtraStyle?: ViewStyle; // ✅ NEW PROP
}

export default function HeaderBackButton({
  title,
  hasSVG = true,
  svgIcon,
  onBackPress,
  extraStyle,
  svgIconExtraStyle,
}: HeaderBackButtonProps): React.JSX.Element {
  return (
    <View style={[styles.container, extraStyle]}>
      {hasSVG ? (
        <TouchableOpacity style={[styles.iconWrapper, svgIconExtraStyle]} onPress={onBackPress}>
          {svgIcon}
        </TouchableOpacity>
      ) : (
        <View style={styles.iconWrapper} />
      )}
      <AppText
        presetColor={'textSecondary'}
        transText={title as TxKeyPath}
        presetStyle='screenHeading'
        style={styles.title}
      />
      <View style={styles.iconWrapper} /> {/* Placeholder for right alignment */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.sm,
    justifyContent: 'space-between',
  },
  iconWrapper: {
    zIndex: 1,
    // width: '100%',
    width: normalizeHeight(40),
    paddingVertical: normalizeHeight(12),
    right: 0,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  title: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
  },
});
