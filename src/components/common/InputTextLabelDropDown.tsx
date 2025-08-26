import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  ViewStyle,
  KeyboardTypeOptions,
  Pressable,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import {SVG} from '../../assets';
import {Colors, COLORS, CustomTheme} from '../../theme';
import AppText from './AppText';
import {TxKeyPath} from '../../i18n/types';
import {normalizeHeight} from '@/utils';
import {ZodError} from 'zod';
import {useAppStore} from '@/store';
import {useTheme} from '@react-navigation/native';

type dataItem = {
  id: number;
  title: string;
};
interface InputTextLabelDropDownType {
  textLable: TxKeyPath;
  textInputStyle?: ViewStyle;
  textLabelStyle?: ViewStyle;
  editable?: boolean;
  viewStyle?: ViewStyle;
  onChangeText: (text: string) => void;
  keyType?: KeyboardTypeOptions;
  placeHolder?: string;
  value?: string | undefined;
  disableAutoCapitalize?: boolean;
  dropDownData: dataItem[];
  dropDown: boolean;
  dropDownStyle?: ViewStyle;
  validationError?: ZodError; // ✅ Add this
  clearValidationError?: (fieldName: string) => void;
}

export default function InputTextLabelDropDown(props: InputTextLabelDropDownType): React.JSX.Element {
  /*
   ** Props
   */
  const {
    textLable,
    textInputStyle = {},
    textLabelStyle = {},
    editable = true,
    viewStyle = {},
    onChangeText,
    keyType = 'default',
    placeHolder = '',
    value = '',
    dropDown = false,
    dropDownData = [],
    disableAutoCapitalize = false,
    validationError,
    dropDownStyle = {},
    clearValidationError,
  } = props;
  /*
   ** State
   */
  const [itemData, setItemData] = useState(dropDownData);
  const [isDropDown, setIsDropDown] = useState(false);

  /*
   ** Hooks
   */
  const {colors} = useTheme() as CustomTheme;
  const theme = useAppStore(state => state.theme);
  /*
   ** Functions
   */
  /*
   ** Everything when user type fillter condition execute to filte data
   */
  const onChangeTextDropDown = (e: string): void => {
    onChangeText(e);
    setItemData(dropDownData.filter(item => item.title?.toLowerCase()?.includes(e?.toLowerCase())));
  };

  /**
   * Memoized error message based on validation errors and text label.
   * Logs the validation error and specific issue related to the text label.
   * Returns the error message if an issue is found for the given text label.
   * Otherwise, returns an empty string.
   */
  const formErrorMsg = useMemo(() => {
    // Return validation error from props (form-level validation)
    if (!validationError || !textLable) return '';
    console.log('🚀 ~ formErrorMsg ~ validationError:', validationError);
    // checking if error exists of this text label
    const issue = validationError.issues.find(issue => {
      return issue.path[0] === textLable;
    });
    console.log('🚀 ~ formErrorMsg ~ issue:', issue);
    // if issue exists then returing to show on the screen
    if (issue) return issue.message;
    return '';
  }, [validationError, textLable]);

  const errorMsg = formErrorMsg || '';
  /*
   ** Rendering breederlist in drop down view
   */
  const renderBreederList = ({item}: {item: dataItem}) => {
    return (
      <TouchableOpacity
        style={styles.renderItemStyle}
        onPress={() => {
          onChangeText(item?.title);
          setIsDropDown(false);
          // setErrorMsg('');
          if (clearValidationError) {
            clearValidationError(textLable);
          }
        }}>
        <AppText presetStyle={'smallLabel'} presetColor={'textSecondary'}>
          {item?.title}
        </AppText>
      </TouchableOpacity>
    );
  };

  /*
   ** Redering drop down view if data is there if not it will return list is empty
   */
  const renderDropDownView = () => {
    if (!isDropDown) {
      return <></>;
    }
    if (dropDownData.length === 0) {
      return (
        <View style={[$dropDownViewStyle(colors, errorMsg), dropDownStyle]}>
          <AppText transText={'listIsEmpty'} presetStyle={'textInputHeading'} style={textLabelStyle} />
        </View>
      );
    }
    if (isDropDown && dropDownData?.length > 0) {
      return (
        <View style={[$dropDownViewStyle(colors, errorMsg), dropDownStyle]}>
          <FlatList
            data={itemData}
            keyExtractor={(item, index) => `index-${index}`}
            showsVerticalScrollIndicator={false}
            renderItem={renderBreederList}
          />
        </View>
      );
    }
    return <></>;
  };
  return (
    <View style={[styles.mainContStyle, viewStyle]}>
      <AppText
        transText={textLable}
        presetStyle={'smallLabel'}
        style={textLabelStyle}
        presetColor={'textTransparent'}
      />
      <Pressable
        style={[$inputStyle2(colors, errorMsg), textInputStyle]}
        onPress={() => {
          setIsDropDown(!isDropDown);
        }}>
        <TextInput
          style={[styles.textInput2, {color: theme == 'dark' ? COLORS.white : COLORS.black}]}
          editable={editable}
          keyboardType={keyType}
          onFocus={() => setIsDropDown(true)}
          placeholderTextColor={'rgba(137, 137, 137, 1)'}
          placeholder={placeHolder}
          value={value}
          pointerEvents='none'
          onChangeText={text => {
            if (dropDownData) {
              onChangeTextDropDown(text);
            } else {
              onChangeText(text);
            }
          }}
          autoCapitalize={disableAutoCapitalize ? 'none' : 'sentences'}
          autoCorrect={false}
        />

        {/* rendering drop down icon */}

        <View style={styles.rightButtonStyle}>
          {isDropDown ? (
            theme === 'dark' ? (
              <SVG.DropUpIconDark />
            ) : (
              <SVG.DropUpIconLight />
            )
          ) : theme === 'dark' ? (
            <SVG.DropDownIconDark />
          ) : (
            <SVG.DropDownIconLight />
          )}
        </View>
      </Pressable>

      {/* rendering drop down view */}
      {dropDown ? renderDropDownView() : null}

      {errorMsg !== '' && (
        <AppText presetStyle={'error'} presetColor={'error'}>
          {errorMsg}
        </AppText>
      )}
    </View>
  );
}

/*
 ** This style approach is used for synamic styles
 */
const $inputStyle2 = (colors: Colors, error?: string): ViewStyle => {
  return {
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: error ? colors.error : colors.border,
    paddingLeft: 10,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: normalizeHeight(60),
    marginTop: 5,
    width: '100%',
    borderRadius: 10,
  };
};
const $dropDownViewStyle = (colors: Colors, error?: string): ViewStyle => {
  return {
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderColor: error ? colors.error : colors.border,
    borderTopWidth: 0,
    borderWidth: 1.5,
    height: normalizeHeight(120),
    marginTop: normalizeHeight(-7),
    backgroundColor: colors.background,
  };
};

const styles = StyleSheet.create({
  renderItemStyle: {
    height: 30,
    marginVertical: 3,
    paddingLeft: 15,
    width: '100%',
  },

  rightButtonStyle: {
    alignItems: 'flex-end',
    height: 40,
    justifyContent: 'center',
    position: 'absolute',
    right: 10,
    width: 50,
    // backgroundColor: 'red',
  },

  textInput2: {
    height: '100%',
    width: '95%',
  },
  mainContStyle: {
    alignSelf: 'center',
    width: '100%',
    marginBottom: normalizeHeight('xs'),
  },
});
