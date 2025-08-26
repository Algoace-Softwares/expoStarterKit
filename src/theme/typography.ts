import {StyleSheet} from 'react-native';
const fonts = {
  openSans: {
    light: 'OpenSans-Light',
    regular: 'OpenSans-Regular',
    medium: 'OpenSans-Medium',
    semiBold: 'OpenSans-SemiBold',
    bold: 'OpenSans-Bold',
    extraBold: 'OpenSans-ExtraBold',
    italic: 'OpenSans-Italic',
  },
  zain: {
    extraLight: 'Zain-ExtraLight',
    light: 'Zain-Light',
    regular: 'Zain-Regular',
    bold: 'Zain-Bold',
    extraBold: 'Zain-ExtraBold',
    black: 'Zain-Black',
    italic: 'Zain-Italic',
    lightItalic: 'Zain-LightItalic',
  },
};

export const typography = {
  /**
   * The fonts are available to use, but prefer using the semantic name.
   */
  fonts,
  /**
   * The primary font. Used in most places.
   */
  primary: fonts.openSans,
  /**
   * An alternate font used for perhaps titles and stuff.
   */
  secondary: fonts.zain,
};
/*
 ** Dont use font weight greater then 700 other wise it will not work in andorid
 */
export const Globaltypography = StyleSheet.create({
  button: {
    fontFamily: typography.primary.bold,
    fontSize: 18,
    // fontWeight: '700',
  },
  title: {
    fontFamily: typography.fonts.zain.bold,
    fontSize: 22,
    // fontWeight: '700',
  },
  default: {
    fontFamily: typography.primary.regular,
    fontSize: 14,
    // fontWeight: '400',
    // lineHeight: 18,
  },
  formLabel: {
    fontFamily: typography.primary.regular,
    fontSize: 16,
    // fontWeight: '400',
    // lineHeight: 21,
  },
  largeHeading: {
    fontFamily: typography.secondary.bold,
    fontSize: 60,
    // color: '#ffffff',
    // fontWeight: '600',
  },
  heading: {
    fontFamily: typography.secondary.bold,
    fontSize: 40,
    // color: '#ffffff',
    // fontWeight: '600',
  },
  headingDescription: {
    fontFamily: typography.primary.regular,
    fontSize: 14,
    // color: '#ffffff',
    // fontWeight: '400',
    // lineHeight: 16,
  },
  smallButton: {
    fontFamily: typography.primary.regular,
    fontSize: 13,
    // fontWeight: '400',
    // lineHeight: 15,
  },
  smallLabel: {
    fontFamily: typography.primary.regular,
    fontSize: 13,
    // fontWeight: '400',
  },
  smallLabelBold: {
    fontFamily: typography.primary.medium,
    fontSize: 14,
    // fontWeight: '600',
  },
  labelSemiBold: {
    fontFamily: typography.primary.semiBold,
    fontSize: 14,
    // fontWeight: '600',
  },
  error: {
    fontFamily: typography.primary.bold,
    fontSize: 12,

    // fontWeight: '600',
  },
  subHeading: {
    fontFamily: typography.secondary.bold,
    fontSize: 18,
    // fontWeight: '600',
    // lineHeight: 23,
  },
  screenHeading: {
    fontFamily: typography.secondary.bold,
    fontSize: 25,
    // fontWeight: '700',
    // lineHeight: 18,
  },
  textInputHeading: {
    fontFamily: typography.primary.regular,
    fontSize: 14,
    // fontWeight: '600',
    // lineHeight: 16,
  },
  userInfoLabel: {
    fontFamily: typography.primary.semiBold,
    fontSize: 16,
    // fontWeight: '600',
    // lineHeight: 16,
  },
  dateLabel: {
    fontFamily: typography.primary.semiBold,
    fontSize: 15,
    // fontWeight: '600',
    // lineHeight: 16,
  },
  userName: {
    fontFamily: typography.primary.semiBold,
    fontSize: 16,
    textDecorationLine: 'underline',
    // fontWeight: '600',
    // lineHeight: 16,
  },
  counts: {
    fontFamily: typography.primary.regular,
    fontSize: 15,
    // fontWeight: '400',
    // lineHeight: 16,
  },
  userNameLabel: {
    fontFamily: typography.primary.semiBold,
    fontSize: 16,
    // fontWeight: '600',
    // lineHeight: 16,
  },
  userInfoValue: {
    fontFamily: typography.primary.semiBold,
    fontSize: 16,
    // fontWeight: '600',
    textDecorationLine: 'underline',
    // fontWeight: '600',
    // lineHeight: 16,
  },
  userInfoValueNoUnderline: {
    fontFamily: typography.primary.semiBold,
    fontSize: 16,
    // fontWeight: '600',
    // textDecorationLine:'underline'
    // fontWeight: '600',
    // lineHeight: 16,
  },
  paymentFontPrimary: {
    fontFamily: typography.primary.regular,
    fontSize: 15,
    // fontWeight: '600',
    // textDecorationLine:'underline'
    // fontWeight: '600',
    // lineHeight: 16,
  },
  paymentFontSecondary: {
    fontFamily: typography.primary.regular,
    fontSize: 13,
    // fontWeight: '400',
    // textDecorationLine:'underline'
    // fontWeight: '600',
    // lineHeight: 16,
  },
  certificateProgress: {
    fontFamily: typography.primary.semiBold,
    fontSize: 14,
    // fontWeight: '600',
    // lineHeight: 18,
  },

  captainInfoBold: {
    fontFamily: typography.primary.regular,
    fontSize: 12,
    // fontWeight: '600',
    // lineHeight: 18,
  },
  certificateCompletion: {
    fontFamily: typography.primary.regular,
    fontSize: 13,
    // fontWeight: '600',
    // lineHeight: 18,
  },
  paymentTotal: {
    fontFamily: typography.primary.regular,
    fontSize: 12,
    // fontWeight: '400',
    // lineHeight: 18,
  },
  certificateName: {
    fontFamily: typography.primary.semiBold,
    fontSize: 13,
    // fontWeight: '600',
    // lineHeight: 18,
  },
  logDaysHeading: {
    fontFamily: typography.primary.regular,
    fontSize: 14,
    // fontWeight: '700',
    // lineHeight: 18,
  },
  offcialCount: {
    fontFamily: typography.fonts.openSans.bold,
    fontSize: 15,
    // fontWeight: '700',
    // lineHeight: 18,
  },
  successModalHeading: {
    fontFamily: typography.primary.regular,
    fontSize: 16,
    // fontWeight: '400',
    // borderWidth:1,
    // borderColor:COLORS.black
    // lineHeight: 18,
  },
  successModalSubHeading: {
    fontFamily: typography.primary.regular,
    fontSize: 16,
    // fontWeight: '700',

    // lineHeight: 18,
  },
  basicHeader: {
    fontFamily: typography.fonts.zain.regular,
    fontSize: 25,
    // fontWeight: '700',
    // lineHeight: 18,
  },
  basicSubHeader: {
    fontFamily: typography.fonts.zain.regular,
    fontSize: 22,
    // fontWeight: '700',
    // lineHeight: 18,
  },
  uploadFileHeading: {
    fontFamily: typography.fonts.zain.regular,
    fontSize: 18,
    // fontWeight: '700',
    // lineHeight: 18,
  },
});
