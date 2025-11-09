import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ScreenConstants } from '@entity/ScreenConstants';
import SplashScreen from '@screens/onboarding/Splash.screen';
import PlaygroundScreen from '@screens/playground/Playground.screen';
import HomeScreen from '@screens/home/Home.screen';
import LoginScreen from '@screens/auth/Login.screen';
import AddItemScreen from '@screens/items/add/AddItem.screen';
import EditItemScreen from '@screens/items/edit/EditItem.screen';

const Routes = createNativeStackNavigator();

export const AppRoutes = () => {
  return (
    <Routes.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Routes.Screen
        name={ScreenConstants.SPLASH_SCREEN}
        component={SplashScreen}
      />
      <Routes.Screen
        name={ScreenConstants.PLAYGROUND_SCREEN}
        component={PlaygroundScreen}
      />
      <Routes.Screen
        name={ScreenConstants.HOME_SCREEN}
        component={HomeScreen}
      />
      <Routes.Screen
        name={ScreenConstants.LOGIN_SCREEN}
        component={LoginScreen}
      />
      <Routes.Screen
        name={ScreenConstants.ADD_ITEM_SCREEN}
        component={AddItemScreen}
      />
      <Routes.Screen
        name={ScreenConstants.EDIT_ITEM_SCREEN}
        component={EditItemScreen}
      />
    </Routes.Navigator>
  );
};
