import { NKImages } from '@assets/images';
import { ScreenConstants } from '@entity/ScreenConstants';
import { navigate } from '@navigation/RootNavigators';
import { NKColors } from '@utils/NKColors';
import React, { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';

const SplashScreen: React.FC = () => {
  useEffect(() => {
    // Simulate a splash screen delay
    const timer = setTimeout(() => {
      // Navigate to the onboarding screen after the delay
      navigate(ScreenConstants.HOME_SCREEN);
    }, 2000); // 2 seconds delay

    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={NKImages.sellerAppLogo}
        style={styles.image}
        resizeMode="center"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: NKColors.backgroundColor,
  },
  image: {
    width: 220,
    height: 220,
  },
});

export default SplashScreen;
