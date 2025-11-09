import {appColorConfig} from '@assets/config/appColorConfig';
import {MD3DarkTheme, MD3LightTheme} from 'react-native-paper';

const appConfig = appColorConfig;

export const darkTheme = {
  ...MD3DarkTheme,
  dark: true,
  colors: {
    ...MD3DarkTheme.colors,
    mbColors: appConfig.darkColors,
    primary: appConfig.darkColors.blueColor,
    secondary: '#d7ade8',
    // primaryContainer: appConfig.darkColors.blueColor,
    secondaryContainer: appConfig.darkColors.secondaryContainer,
    background: appConfig.darkColors.backgroundColor,
    text: appConfig.darkColors.secondaryContainer,
  },
};

export const lightTheme = {
  ...MD3LightTheme,
  dark: false,
  colors: {
    ...MD3LightTheme.colors,
    mbColors: appConfig.lightColors,
    primary: appConfig.lightColors.themeColor,
    secondary: '#e3baf3',
    // primaryContainer: appConfig.lightColors.themeColor,
    // secondaryContainer: appConfig.lightColors.viceTextColor,
    background: appConfig.lightColors.backgroundColor,
    text: appConfig.lightColors.viceTextColor,
  },
};
