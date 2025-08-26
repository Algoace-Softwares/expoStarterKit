import React, {useState} from 'react';
import {
  AppButton,
  AuthHeader,
  BackButton,
  InputLablePhoneNumber,
  InputTextLabelDropDown,
  InputTextLableCountry,
  AppScreen,
  ProfileImageUploader,
} from '../../components';
import {countryStates} from '../../data';
import {StyleSheet} from 'react-native';
import {useLocalSearchParams, useRouter} from 'expo-router';
import useImagePicker from '@/hooks/useImagePicker';
import {ImagePickerAsset} from 'expo-image-picker';

export default function ContactScreen() {
  /*
   ** Routing params
   */

  const {lastName, email, password, firstName} = useLocalSearchParams<{
    lastName: string;
    email: string;
    password: string;
    firstName: string;
  }>();
  /*
   ** States
   */
  const [state, setState] = useState<string>('sindh');
  const [country, setCountry] = useState<string>('afghanistan');
  const [phoneNumber, setPhoneNumber] = useState<string>('3344616166');
  const [imageAsset, setImageAsset] = useState<ImagePickerAsset | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  /*
   ** Hooks
   */
  const router = useRouter();
  const {onPressImageUpload} = useImagePicker();
  /*
   ** Functions
   */
  const checkTextFieldValidation = (): boolean => {
    if (!phoneNumber || !state) {
      return false;
    }
    return true;
  };
  /*
   ** when signUp pressedfor
   */
  const SignUpPressed = async () => {
    if (!checkTextFieldValidation()) {
      return;
    }
    try {
      const params = {
        emailAddress: email?.toLowerCase(),
        password,
        firstName,
        lastName,
        phoneNumber: phoneNumber ? `+1${phoneNumber}` : undefined,
        state,
        city: country,
      };

      console.log('params is:', params);
      setLoading(true);
      //   await signUp(params);z
      setLoading(false);

      // navigating to another screen
      router.navigate('ConfirmSignupScreen', {
        email,
        password,
      });
    } catch (error) {
      setLoading(false);
      console.log('🚀 ~ SignUpPressed ~ error:', error);
    }
  }; /*
   * open camear or gallery for image upload
   */
  const onPressMedia = (): void => {
    setLoading(true);
    // calling hook function
    onPressImageUpload({
      callBck: result => {
        console.log('result in main file is', result);
        if (result.assets && result.assets[0]) {
          const imageData = result.assets[0];
          setImageAsset(imageData);
        }
        setLoading(false);
      },
    });
  };

  return (
    <AppScreen>
      <BackButton />
      <AuthHeader text1={'contact'} text2={'contactLable'} />
      {/* Profile Image uploader */}
      <ProfileImageUploader loading={loading} onPressCamera={onPressMedia} imageAsset={imageAsset} />
      <InputLablePhoneNumber
        textLable={'phoneNumber'}
        viewStyle={styles.InputViewStyle}
        onChangeText={setPhoneNumber}
        value={phoneNumber}
      />
      <InputTextLableCountry
        textLable={'Country'}
        viewStyle={styles.InputViewStyle}
        onCountrySelect={setCountry}
        value={country}
        placeHolder={'select-country'}
      />
      <InputTextLabelDropDown
        textLable={'state'}
        viewStyle={styles.InputViewStyle}
        onChangeText={setState}
        value={state}
        dropDown={true}
        dropDownData={countryStates}
      />

      {/* Main button */}
      <AppButton loading={loading} title={'signUp'} onPress={SignUpPressed} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  InputViewStyle: {
    marginHorizontal: 20,
    marginTop: 15,
  },
});
