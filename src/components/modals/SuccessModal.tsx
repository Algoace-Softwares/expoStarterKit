import React from 'react';
import {Modal, View, StyleSheet, TouchableWithoutFeedback} from 'react-native';
import {AppText} from '@/components';
import {SVG} from '@/assets';
import {COLORS, CustomTheme, Globaltypography, SPACING, useThemeConfig} from '@/theme';
import {TxKeyPath} from '@/i18n/types';
import {useAppStore} from '@/store';

interface SuccessModalProps {
  visible: boolean;
  onClose: () => void;
  message: string;
  highlight: string;
  isError?: boolean;
}

export default function SuccessModal({visible, onClose, message, highlight, isError}: SuccessModalProps) {
  console.log('🚀 ~ SuccessModal ~ message:', message);
  console.log('🚀 ~ SuccessModal ~ isError:', isError);
  const theme = useAppStore().theme;
  const {colors} = useThemeConfig() as CustomTheme;
  return (
    <Modal transparent animationType='fade' visible={visible}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <View style={[styles.container, {backgroundColor: colors.popup}]}>
            {isError ? <SVG.error /> : <SVG.CheckSuccess />}
            {/* Replace with your check icon */}
            <AppText
              style={[Globaltypography.successModalHeading, {textAlign: 'center', paddingTop: 15, paddingBottom: 15}]}
              transText={message as TxKeyPath}
              presetStyle={'smallLabelBold'}
              presetColor={'textSecondary'}
            />
            <AppText
              style={[Globaltypography.successModalSubHeading, {textAlign: 'center'}]}
              transText={highlight as TxKeyPath}
              presetStyle={'smallLabelBold'}
              presetColor={'textSecondary'}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    borderRadius: 16,
    padding: SPACING.xl,
    alignItems: 'center',
    width: '65%',
    paddingVertical: 60,
  },
  text: {
    marginTop: SPACING.md,
    textAlign: 'center',
    color: COLORS.white,
  },
  highlight: {
    marginTop: 4,
    color: COLORS.buttonLight,
    textAlign: 'center',
  },
});
