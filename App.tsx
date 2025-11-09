/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { navigationRef } from '@navigation/RootNavigators';
import { NavigationContainer } from '@react-navigation/native';
import { AppRoutes } from '@routes/AppRoutes';
import { NKConstants } from '@utils/NKConstants';
import { retrieveItem } from '@utils/NKSessionUtils';
import i18next from 'i18next';
import { useMemo, useEffect } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';

function App() {
  const setAppLanguage = useMemo(async () => {
    const selectedLanguage = await retrieveItem(
      NKConstants.SELECTED_LANGUAGE,
      'en',
    );
    console.log('selectedLanguage', selectedLanguage);
    i18next.changeLanguage(selectedLanguage);
  }, []);

  useEffect(() => {
    setAppLanguage;
    return () => {};
  }, [setAppLanguage]);

  return (
    <NavigationContainer ref={navigationRef}>
      {/* <SafeAreaView style={styles.safeAreacontainer}> */}
      <View style={styles.container}>
        <StatusBar barStyle={'dark-content'} />
        <AppRoutes />
      </View>
      {/* </SafeAreaView> */}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeAreacontainer: {
    flex: 1,
  },
});

export default App;
