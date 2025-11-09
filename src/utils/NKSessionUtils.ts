import EncryptedStorage from 'react-native-encrypted-storage';
import {NKUtils} from '@utils/NKUtils';

/**
 * store the item with key and value
 * @param key
 * @param value
 */
export const storeItem = async (key: string, value: any): Promise<boolean> => {
  try {
    await EncryptedStorage.setItem(key, value.toString());
    return true;
  } catch (error) {
    console.log('storeItem-Error', error);
    return false;
  }
};

/**
 * retrieve the item with key and value
 * @param key
 * @param defaultValue
 * @returns
 */
export const retrieveItem = async (
  key: string,
  defaultValue?: any,
): Promise<any> => {
  try {
    const item = await EncryptedStorage.getItem(key);
    console.log('retrieveItem-item', item);
    console.log('isEmptyValue', NKUtils.isEmpty(item));
    if (NKUtils.isEmpty(item)) {
      return defaultValue;
    } else {
      return item;
    }
  } catch (error) {
    console.log('retrieveItem-Error', error);
    return defaultValue;
  }
};

/**
 * remove item based on key
 * @param key
 * @returns
 */
export const removeItem = async (key: string): Promise<boolean> => {
  try {
    await EncryptedStorage.removeItem(key);
    return true;
  } catch (error) {
    console.log('removeItem-error', error);
    return false;
  }
};

/**
 * clear all the items from encrypted storage
 * @returns
 */
export const clearAllItems = async (): Promise<boolean> => {
  try {
    await EncryptedStorage.clear();
    return true;
  } catch (error) {
    console.log('clearAllItems-error', error);
    return false;
  }
};
