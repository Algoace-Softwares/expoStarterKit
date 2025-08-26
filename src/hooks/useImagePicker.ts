import {Alert} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {appUtils} from '../utils';

interface onPressUploadType {
  callBck: (data: ImagePicker.ImagePickerResult) => void;
}

export default function useImagePicker() {
  /*
   ** for uploading image
   */
  const onPressImageUpload = ({callBck}: onPressUploadType): void => {
    const options: ImagePicker.ImagePickerOptions = {
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      allowsMultipleSelection: false,
    };

    Alert.alert('Upload profile Image', 'Choose upload options', [
      // camera btn
      {
        text: 'Camera',
        onPress: async () => {
          try {
            // Check camera permissions
            const {status: cameraStatus} = await ImagePicker.getCameraPermissionsAsync();

            if (cameraStatus !== 'granted') {
              const {status: newCameraStatus} = await ImagePicker.requestCameraPermissionsAsync();
              if (newCameraStatus !== 'granted') {
                appUtils.showToast('Error', 'Camera permission is required to take photos', 'error');
                return;
              }
            }

            // Launch camera
            const result = await ImagePicker.launchCameraAsync(options);
            console.debug('Camera result:', result);

            if (!result.canceled && result.assets && result.assets.length > 0) {
              callBck(result);
            }
          } catch (error) {
            console.error('Camera error:', error);
            appUtils.showToast('Error', 'Failed to access camera', 'error');
          }
        },
        style: 'cancel',
      },
      // gallery btn
      {
        text: 'Gallery',
        onPress: async () => {
          try {
            // Check media library permissions
            const {status: mediaStatus} = await ImagePicker.getMediaLibraryPermissionsAsync();

            if (mediaStatus !== 'granted') {
              const {status: newMediaStatus} = await ImagePicker.requestMediaLibraryPermissionsAsync();
              if (newMediaStatus !== 'granted') {
                appUtils.showToast('Error', 'Gallery permission is required to select photos', 'error');
                return;
              }
            }

            // Launch image library
            const result = await ImagePicker.launchImageLibraryAsync(options);
            console.log('Gallery result:', result);

            if (!result.canceled && result.assets && result.assets.length > 0) {
              callBck(result);
            }
          } catch (error) {
            console.error('Gallery error:', error);
            appUtils.showToast('Error', 'Failed to access gallery', 'error');
          }
        },
        style: 'cancel',
      },
      // cancel btn
      {
        text: 'Cancel',
        onPress: () => console.log('onPress cancel'),
        style: 'cancel',
      },
    ]);
  };

  /*
   ** for uploading video
   */
  const onPressVideoUpload = ({callBck}: onPressUploadType): void => {
    const options: ImagePicker.ImagePickerOptions = {
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      allowsEditing: true,
      videoMaxDuration: 5,
      videoQuality: ImagePicker.UIImagePickerControllerQualityType.Medium,
      allowsMultipleSelection: false,
    };

    Alert.alert('Upload Video', 'Choose upload options', [
      // camera btn
      {
        text: 'Video Camera',
        onPress: async () => {
          try {
            // Check camera permissions
            const {status: cameraStatus} = await ImagePicker.getCameraPermissionsAsync();

            if (cameraStatus !== 'granted') {
              const {status: newCameraStatus} = await ImagePicker.requestCameraPermissionsAsync();
              if (newCameraStatus !== 'granted') {
                appUtils.showToast('Error', 'Camera permission is required to record videos', 'error');
                return;
              }
            }

            // Launch camera for video
            const result = await ImagePicker.launchCameraAsync(options);
            console.debug('Video camera result:', result);

            if (!result.canceled && result.assets && result.assets.length > 0) {
              const videoAsset = result.assets[0];
              // Check video size (50MB limit)
              if (videoAsset.fileSize && videoAsset.fileSize > 50000000) {
                appUtils.showToast('Error', 'Video file size must be less than 50MB', 'error');
                return;
              }
              callBck(result);
            }
          } catch (error) {
            console.error('Video camera error:', error);
            appUtils.showToast('Error', 'Failed to access camera for video recording', 'error');
          }
        },
        style: 'cancel',
      },
      // gallery btn
      {
        text: 'Video Gallery',
        onPress: async () => {
          try {
            // Check media library permissions
            const {status: mediaStatus} = await ImagePicker.getMediaLibraryPermissionsAsync();

            if (mediaStatus !== 'granted') {
              const {status: newMediaStatus} = await ImagePicker.requestMediaLibraryPermissionsAsync();
              if (newMediaStatus !== 'granted') {
                appUtils.showToast('Error', 'Gallery permission is required to select videos', 'error');
                return;
              }
            }

            // Launch video library
            const result = await ImagePicker.launchImageLibraryAsync(options);
            console.log('Video gallery result:', result);

            if (!result.canceled && result.assets && result.assets.length > 0) {
              const videoAsset = result.assets[0];
              // Check video size (50MB limit)
              if (videoAsset.fileSize && videoAsset.fileSize > 50000000) {
                appUtils.showToast('Error', 'Video file size must be less than 50MB', 'error');
                return;
              }
              callBck(result);
            }
          } catch (error) {
            console.error('Video gallery error:', error);
            appUtils.showToast('Error', 'Failed to access gallery for video selection', 'error');
          }
        },
        style: 'cancel',
      },
      // cancel btn
      {
        text: 'Cancel',
        onPress: () => console.log('onPress cancel'),
        style: 'cancel',
      },
    ]);
  };

  return {onPressImageUpload, onPressVideoUpload};
}
