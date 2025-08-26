import {appUtils} from '@/utils';
import * as DocumentPicker from 'expo-document-picker';

// Mapping of file extensions to their corresponding MIME types
const fileTypeMap: Record<string, string> = {
  pdf: 'application/pdf',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  doc: 'application/doc',
  msdoc: 'application/ms-doc',
  msword: 'application/msword',
};

// Extract the list of MIME types from the map
const fileType = Object.values(fileTypeMap);

/**
 * Function to open the document picker and allow the user to select a file.
 * Validates the selected file against allowed MIME types.
 *
 * @param allowedTypes - Optional list of allowed MIME types (defaults to all in `fileTypeMap`)
 * @returns An object with the selected file and its resolved MIME type, or `null` if canceled or invalid
 */
export async function handleFilePick(allowedTypes: string[] = fileType) {
  try {
    // Open document picker with given options
    const result = await DocumentPicker.getDocumentAsync({
      type: allowedTypes, // Restrict selection to allowed types
      copyToCacheDirectory: false, // Prevent copying the file to cache
      multiple: false, // Allow only one file selection
    });

    console.log('🚀 ~ handleFilePick ~ result:', result);

    // If user cancels the picker, return null
    if (result.canceled) {
      return null;
    }

    // Get the selected file from the result
    const file = result.assets[0];
    console.log('🚀 ~ handleFilePick ~ file:', file);

    // Extract the file extension from the file name and convert it to lowercase
    const fileExt = file.name.split('.').pop()?.toLowerCase();

    // Validate the MIME type and extension against allowed types
    if (!file.mimeType || !allowedTypes.includes(file.mimeType)) {
      appUtils.showToast('Error', 'Unsupported file type selected!', 'error');
      throw new Error('Unsupported file type selected!');
    } else if (!fileExt) {
      appUtils.showToast('Error', 'Unsupported file type selected!', 'error');
      throw new Error('Unsupported file type selected!');
    }
    // Return the file and its mapped MIME type based on extension
    return {file, fileExt: file.mimeType || fileTypeMap[fileExt]};
  } catch (error) {
    // Log and optionally handle any error that occurs during the process
    console.log('🚀 ~ handleFilePick ~ error:', error);
    return null;
  }
}
