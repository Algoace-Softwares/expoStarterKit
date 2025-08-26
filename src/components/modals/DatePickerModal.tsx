import {StyleSheet, View, Modal, TouchableOpacity, Platform, ViewStyle} from 'react-native';
import React, {useState} from 'react';
import DatePicker from 'react-native-date-picker';
import {Colors, COLORS, CustomTheme, HEIGHT} from '../../theme';
import AppText from '../common/AppText';
import {useTheme} from '@react-navigation/native';
import {useAppStore} from '@/store';

interface datePickerModalType {
  visible: boolean;
  setVisible: (data: boolean) => void;
  clickAnywhere?: boolean;
  onSelectedDate: (data: Date) => void;
  value: Date;
  isDOB?: boolean; // ✅ NEW!
}

export default function DatePickerModal(props: datePickerModalType) {
  /*
   ** Props
   */
  const {isDOB, visible = false, setVisible, clickAnywhere = false, onSelectedDate, value = new Date()} = props;
  /*
   ** States
   */
  const [androidDate, setAndroidDate] = useState<Date>(() => {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    return date;
  });
  /*
   ** Hooks
   */
  const {colors} = useTheme() as CustomTheme;
  const theme = useAppStore(state => state.theme);
  /*
   ** Functions
   */
  /*
   ** refactory date getting day, month and yaer from that date
   */
  const refactorDate = (selectedDate: Date) => {
    onSelectedDate(selectedDate);
    setVisible(false);
  };

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const tenYearsAgo = new Date(today);
  tenYearsAgo.setDate(today.getDate() - 3650); // approx 10 years

  // NEW for DOB: allow 200 years back
  const seventyYearsAgo = new Date(today);
  seventyYearsAgo.setFullYear(today.getFullYear() - 200);

  return (
    <Modal transparent={true} animationType={'slide'} visible={visible} onRequestClose={() => setVisible(false)}>
      <TouchableOpacity
        activeOpacity={1}
        style={styles.centeredView}
        onPress={() => clickAnywhere && setVisible(false)}>
        <View style={[styles.modalView, $containerStyle(colors)]}>
          {/* header start */}
          <View style={styles.iPhoneStyle} />
          <View style={styles.titleViewStyle}>
            <TouchableOpacity onPress={() => refactorDate(androidDate)}>
              <AppText transText={'selectDate'} presetStyle={'smallLabelBold'} presetColor={'textSecondary'} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setVisible(false)}>
              <AppText transText={'cancel'} presetStyle={'smallLabelBold'} presetColor={'textSecondary'} />
            </TouchableOpacity>
          </View>
          {Platform.OS === 'android' ? (
            <DatePicker
              open={visible}
              date={androidDate}
              mode={'date'}
              // theme='light'
              theme={theme}
              // minimumDate={tenYearsAgo}
              // maximumDate={yesterday}
              minimumDate={isDOB ? seventyYearsAgo : tenYearsAgo}
              maximumDate={isDOB ? yesterday : yesterday}
              onDateChange={setAndroidDate}
            />
          ) : (
            <DatePicker
              modal
              open={visible}
              date={value}
              theme={theme}
              // theme='light'
              // minimumDate={tenYearsAgo}
              // maximumDate={yesterday}
              minimumDate={isDOB ? seventyYearsAgo : tenYearsAgo}
              maximumDate={isDOB ? yesterday : yesterday}
              mode={'date'}
              onConfirm={refactorDate}
              onCancel={() => setVisible(false)}
            />
          )}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

/*
 ** This style approach is used for synamic styles
 */
// rendering backgorund color dynamic styling
const $containerStyle = (colors: Colors): ViewStyle => {
  return {
    backgroundColor: colors.background,
  };
};
/*
 ** static styles
 */
const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  iPhoneStyle: {
    alignSelf: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 2.5,
    height: 5,
    position: 'absolute',
    top: 10,
    width: 85,
  },
  modalView: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderTopLeftRadius: 17,
    borderTopRightRadius: 17,
    borderWidth: 0.5,
    height: HEIGHT * 0.3,
    paddingHorizontal: 20,
    width: '100%',
    alignItems: 'center',
    // justifyContent: 'center',
  },

  titleViewStyle: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
    width: '100%',
  },
});
