import {ASYNC_USER_DATA_KEY, FALL_BACK_LANG, LOGDATA, USER_LANGUAGE} from '@/constants';
import {clearStorage, storage} from '../utils/storage/storage';

/*
 ** set object to us to contain each slice reset function
 */
export const sliceResetFns = new Set<() => void>();
/*
 ** Resetting each slice state
 */
export const resetAllSlices = () => {
  sliceResetFns.forEach(resetFn => {
    resetFn();
  });
  clearStorage();
};
/**
 * Removes specific keys from storage if they exist.
 *
 * This function attempts to delete a predefined list of keys from storage.
 * For each key, it checks if the key exists in storage:
 * - If the key exists, it deletes the key and logs a success message.
 * - If the key does not exist, it logs a warning message.
 *
 * In case of any errors during the process, an error message is logged.
 */
export const removeSpecificKeys = (): void => {
  try {
    const keysToDelete = [ASYNC_USER_DATA_KEY, USER_LANGUAGE, FALL_BACK_LANG, LOGDATA];

    // deleting local data according to the keys provided
    keysToDelete.forEach(key => {
      if (storage.contains(key)) {
        storage.delete(key);
        console.debug(`:white_check_mark: Deleted key: ${key}`);
      } else {
        console.debug(`:warning: Key not found: ${key}`);
      }
    });
  } catch (e) {
    console.debug(':x: ERR [removeSpecificKeys] =====> ', e);
  }
};
