/**
 * @format
 */
import '@localization/i18next';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MultiAppContextProvider } from '@context/MultiAppContextProvider';

const AppWrapper = () => {
  return (
    <GestureHandlerRootView>
      <MultiAppContextProvider>
        <App />
      </MultiAppContextProvider>
    </GestureHandlerRootView>
  );
};

AppRegistry.registerComponent(appName, () => AppWrapper);
