import {Dimensions, Platform} from 'react-native';

import {retrieveItem, storeItem} from './NKSessionUtils';
import {NKConstants} from '@utils/NKConstants';
import i18next from 'i18next';

const getWindowWidth = () => {
  const {width, height} = Dimensions.get('window');
  const windowWidth = width < height ? width : height;
  return windowWidth;
};

const getWindowHeight = () => {
  const {width, height} = Dimensions.get('window');
  const windowHeight = width < height ? height : width;
  return windowHeight;
};

const determineAndSetOrientation = () => {
  console.log('first');
  let width = Dimensions.get('window').width;
  let height = Dimensions.get('window').height;

  if (width < height) {
    console.log('first');
    return NKConstants.PORTRAIT;
  } else {
    return NKConstants.LANDSCAPE;
  }
};

const isPlatformIos = () => {
  if (Platform.OS === 'ios') {
    return true;
  }
  return false;
};

const isPlatformAndroid = () => {
  if (Platform.OS === 'android') {
    return true;
  }
  return false;
};

const isEmpty = (value: any) => {
  return value === undefined || value === null || value?.length === 0;
};

const toggleTheme = (
  changeTheme: any,
  theme: any,
  defaultColorTheme: any = 'light',
) => {
  console.log('Theme=====>', theme);
  if (theme === 'light') {
    changeTheme('dark');
    storeItem(NKConstants.SELECTED_THEME, 'dark');
  } else if (theme === 'dark') {
    changeTheme('light');
    storeItem(NKConstants.SELECTED_THEME, 'light');
  } else {
    changeTheme(defaultColorTheme);
    storeItem(NKConstants.SELECTED_THEME, 'system');
  }
};

const updateAppTheme = (
  changeTheme: any,
  theme: any,
  defaultColorTheme: any,
) => {
  console.log('updateTheme=====>', theme);
  if (theme === 'system') {
    changeTheme(defaultColorTheme);
    storeItem(NKConstants.SELECTED_THEME, 'system');
  } else if (theme === 'dark') {
    changeTheme(theme);
    storeItem(NKConstants.SELECTED_THEME, 'dark');
  } else {
    changeTheme(theme);
    storeItem(NKConstants.SELECTED_THEME, theme);
  }
};

const selectedAppTheme = async () => {
  const selectedTheme = await retrieveItem(
    NKConstants.SELECTED_THEME,
    'system',
  );
  console.log('selectedTheme==>', selectedTheme);
  return selectedTheme;
};

const toggleLanguage = async () => {
  const selectedLanguage = await retrieveItem(
    NKConstants.SELECTED_LANGUAGE,
    'ta',
  );
  if (selectedLanguage === 'ta') {
    i18next.changeLanguage('en');
    storeItem(NKConstants.SELECTED_LANGUAGE, 'en');
  } else {
    i18next.changeLanguage('ta');
    storeItem(NKConstants.SELECTED_LANGUAGE, 'ta');
  }
};

const getAppLanguage = async () => {
  const selectedLanguage = await retrieveItem(
    NKConstants.SELECTED_LANGUAGE,
    'ta',
  );
  return selectedLanguage;
};

const updateLanguage = async (language: string) => {
  i18next.changeLanguage(language);
  storeItem(NKConstants.SELECTED_LANGUAGE, language);
};

const languageText = async () => {
  const selectedLanguage = await retrieveItem(
    NKConstants.SELECTED_LANGUAGE,
    'ta',
  );
  return selectedLanguage === 'ta' ? ' En' : ' த';
};

export const NKUtils = {
  getWindowWidth,
  getWindowHeight,
  determineAndSetOrientation,
  isPlatformIos,
  isPlatformAndroid,
  isEmpty,
  toggleTheme,
  updateAppTheme,
  selectedAppTheme,
  toggleLanguage,
  languageText,
  updateLanguage,
  getAppLanguage,
};
