import React from 'react';
import {Modal, View, StyleSheet, TouchableWithoutFeedback, ActivityIndicator} from 'react-native';
import {AppText, AppButton} from '@/components';
import {SVG} from '@/assets';
import {COLORS, CustomTheme, Globaltypography, SPACING, WIDTH} from '@/theme';
import {useAppStore} from '@/store';
import {normalizeHeight} from '@/utils';
import {useTheme} from '@react-navigation/core';

interface SuccessModalWithActionsProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  message: string;
  loading?: boolean;
  onlyConfirm?: boolean;
  isLogout?: boolean;
  confirmText?: string;
  highlight?: string;
}

export default function SuccessModalWithActions({
  visible,
  onClose,
  onConfirm,
  message,
  isLogout,
  loading = false,
  onlyConfirm,
  confirmText,
}: SuccessModalWithActionsProps) {
  const theme = useAppStore().theme;
  const {colors} = useTheme() as CustomTheme;
  return (
    <Modal transparent animationType='fade' visible={visible}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <View style={[styles.container, {backgroundColor: colors.innerModalBg}]}>
            {isLogout ? <SVG.logout fill={theme === 'dark' ? COLORS.white : COLORS.black} /> : <SVG.delete />}
            <AppText
              style={[
                Globaltypography.successModalHeading,
                {textAlign: 'center', paddingTop: normalizeHeight(20), paddingBottom: 15},
              ]}
              presetStyle={'smallLabelBold'}
              presetColor={'textSecondary'}>
              {message}
            </AppText>
            <View style={styles.buttonContainer}>
              {onlyConfirm ? (
                <AppButton
                  title={confirmText || 'OK'}
                  onPress={onConfirm}
                  smallBtn
                  // btnStyle={{width: '100%'}}
                  loading={loading}
                  loadingColor={COLORS.loaderSecondary}
                />
              ) : (
                <>
                  <AppButton
                    title='no'
                    onPress={onClose}
                    smallBtn
                    textStyle={{color: colors.textSecondary}}
                    btnStyle={{
                      width: '45%',
                      borderRadius: 3,
                      borderWidth: 1,
                      borderColor: colors.noBtnBorder,
                      backgroundColor: theme == 'dark' ? 'transparent' : colors.white,
                    }}
                  />
                  <AppButton
                    title='yes'
                    onPress={onConfirm}
                    smallBtn
                    btnStyle={{
                      width: '45%',
                      borderRadius: 3,
                      backgroundColor: isLogout ? colors.secondaryForBoth : colors.primaryForBoth,
                    }}
                    loading={loading}
                    loadingColor={COLORS.loaderSecondary}
                  />
                </>
              )}
            </View>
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
    borderRadius: 10,
    alignItems: 'center',
    width: WIDTH * 0.9,
    paddingVertical: normalizeHeight(28),
    paddingHorizontal: normalizeHeight(36),
  },
  buttonContainer: {
    width: '80%',
    justifyContent: 'space-around',
    flexDirection: 'row',
  },
  textStyle: {
    ...Globaltypography.formLabel,
  },
});
