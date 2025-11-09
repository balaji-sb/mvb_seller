import {darkTheme, lightTheme} from '@themes/themes';
import {NKConstants} from '@utils/NKConstants';
import {retrieveItem} from '@utils/NKSessionUtils';
import React, {PropsWithChildren, useEffect, useMemo, useState} from 'react';
import {useColorScheme} from 'react-native';
import {PaperProvider} from 'react-native-paper';

export const AppContext = React.createContext(null);

type Props = PropsWithChildren<{}>;

export const MBPaperProvider: React.FC<Props> = props => {
  const colorTheme = useColorScheme();
  const [theme, changeTheme] = useState<'light' | 'dark' | null>();
  const {children} = props;

  console.log('theme', theme);

  const setAppTheme = useMemo(async () => {
    const selectedTheme = await retrieveItem(
      NKConstants.SELECTED_THEME,
      'system',
    );
    console.log('setAppTheme-selectedTheme', selectedTheme);
    if (
      theme !== undefined &&
      colorTheme !== undefined &&
      selectedTheme === 'system'
    ) {
      changeTheme(colorTheme);
    } else {
      changeTheme(selectedTheme);
    }
  }, [changeTheme, colorTheme, theme]);

  useEffect(() => {
    setAppTheme;
  }, [setAppTheme]);

  return (
    <AppContext.Provider value={{theme: theme, changeTheme}}>
      <PaperProvider theme={theme === 'dark' ? darkTheme : lightTheme}>
        {children}
      </PaperProvider>
    </AppContext.Provider>
  );
};
