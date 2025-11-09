import { Alert, Image, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput, Text, Button } from 'react-native-paper';
import { useLocalization } from '@hooks/useLocalization';
import MBSizeBox from '@components/MBSizeBox';
import { NKImages } from '@assets/images';
import { NKColors } from '@utils/NKColors';
import { navigate } from '@navigation/RootNavigators';
import { ScreenConstants } from '@entity/ScreenConstants';

const LoginScreen: React.FC = () => {
  const { locale } = useLocalization();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setLoading] = useState(false);

  const doLogin = () => {
    setLoading(true);
    if (username === 'admin' && password === 'admin') {
      setTimeout(() => {
        setLoading(false);
        navigate(ScreenConstants.HOME_SCREEN);
      }, 2000);
    } else {
      setLoading(false);
      Alert.alert('Invalid login');
    }
  };

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.container}>
        <Image
          source={NKImages.sellerAppLogo}
          style={styles.image}
          resizeMode="center"
        />
      </View>
      <MBSizeBox size={12} />
      <Text variant="headlineSmall" style={styles.title}>
        {locale('auth.login_title')}
      </Text>
      <MBSizeBox size={8} />
      <TextInput
        label={locale('auth.username')}
        placeholder={locale('auth.username')}
        value={username}
        onChangeText={value => setUsername(value)}
        mode="outlined"
      />
      <MBSizeBox size={8} />
      <TextInput
        secureTextEntry
        label={locale('auth.password')}
        placeholder={locale('auth.password')}
        value={password}
        onChangeText={value => setPassword(value)}
        mode="outlined"
        right={<TextInput.Icon icon="eye" />}
      />
      <MBSizeBox size={8} />
      <Button
        mode="elevated"
        buttonColor={NKColors.themeColor}
        textColor={NKColors.white}
        loading={isLoading}
        onPress={doLogin}
      >
        {locale('auth.login')}
      </Button>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  safeAreaContainer: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: NKColors.white,
  },
  image: {
    width: 120,
    height: 120,
  },
  title: {
    textAlign: 'center',
  },
});
