import React from 'react';
import {Modal, View, StyleSheet, TouchableWithoutFeedback, Pressable, Image} from 'react-native';
import {AppText} from '@/components';
import {IMAGES, SVG} from '@/assets';
import {COLORS, Globaltypography, SPACING, WIDTH} from '@/theme';
import {TxKeyPath} from '@/i18n/types';

interface ThemeModalProps {
  visible: boolean;
  onClose: () => void;
  message: string;
  highlight: string;
  callback?:string;
}

export default function DarkmodeModal({visible, onClose,callback}: ThemeModalProps) {
  const DarkModeData = [
    {
      icon: IMAGES.icSun,
      title: 'Light Theme',
      key: 'light',
    },
    {
      icon: IMAGES.icMoon,
      title: 'Dark Theme',
      key: 'dark',
    },
    {
      icon: IMAGES.icSun,
      title: 'Device Default',
      key: 'default',
    },
  ];
  return (
    <Modal transparent animationType='fade' visible={visible}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <View style={styles.container}>
            <AppText
              style={[Globaltypography.successModalSubHeading, {marginBottom: 10}]}
              transText={'Select the Theme Mode'}
              presetStyle={'smallLabelBold'}
              presetColor={'textSecondary'}
            />
            {DarkModeData.map((item, index) => {
              return (
                <Pressable 
                 onPress={()=>callback(item.key)}
                key={index} style={styles.row}>
                  <Image source={item.icon} style={styles.icon} />
                  <AppText
                    style={[Globaltypography.successModalSubHeading, {color: COLORS.black}]}
                    transText={item.title}
                    // presetStyle={'smallLabelBold'}
                    presetColor={'textSecondary'}
                  />
                </Pressable>
              );
            })}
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
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    // alignItems: 'center',
    width: '85%',
    paddingVertical: 30,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: WIDTH * 0.4,
    marginBottom: 15,
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: COLORS.black,
  },
});
