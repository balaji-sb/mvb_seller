import { Image, Pressable, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import NKHeader from '@components/NKHeader';
import { useLocalization } from '@hooks/useLocalization';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NKColors } from '@utils/NKColors';
import {
  Button,
  Icon,
  Modal,
  Portal,
  Switch,
  Text,
  TextInput,
} from 'react-native-paper';
import MBSizeBox from '@components/MBSizeBox';
import * as ImagePicker from 'react-native-image-picker';

const EditItemScreen: React.FC = () => {
  const { locale } = useLocalization();
  const [title, setTitle] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [response, setResponse] = React.useState<any>(null);
  const includeExtra = true;
  const [isSwitchOn, setIsSwitchOn] = React.useState(false);

  interface Action {
    title: string;
    type: 'capture' | 'library';
    options: ImagePicker.CameraOptions | ImagePicker.ImageLibraryOptions;
  }

  const actions: Action[] = [
    {
      title: 'Take Image',
      type: 'capture',
      options: {
        saveToPhotos: true,
        mediaType: 'photo',
        includeBase64: false,
        includeExtra,
      },
    },
    {
      title: 'Select Image',
      type: 'library',
      options: {
        selectionLimit: 0,
        mediaType: 'photo',
        includeBase64: false,
        includeExtra,
      },
    },
  ];

  const [visible, setVisible] = React.useState(false);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);

  const updateItem = () => {};

  const onButtonPress = React.useCallback((type, options) => {
    if (type === 'capture') {
      ImagePicker.launchCamera(options, setResponse);
    } else {
      ImagePicker.launchImageLibrary(options, setResponse);
    }
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <NKHeader title={locale('item.edit_item')} />
      <View style={styles.container}>
        <Text variant="titleMedium">{locale('item.title')}</Text>
        <MBSizeBox size={5} />
        <TextInput
          mode="outlined"
          placeholder={locale('item.title_placeholder')}
          value={title}
          onChangeText={value => setTitle(value)}
        />
        <MBSizeBox size={8} />
        <Text variant="titleMedium">{locale('item.image')}</Text>
        <MBSizeBox size={8} />

        <View style={styles.flexRow}>
          <View>
            {response?.assets ? (
              response?.assets.map(({ uri }: { uri: string }) => (
                <View key={uri}>
                  <Image
                    resizeMode="cover"
                    resizeMethod="scale"
                    style={styles.imageContainer}
                    source={{ uri: uri }}
                  />
                </View>
              ))
            ) : (
              <View style={styles.imageContainer}>
                <Icon
                  source={'image'}
                  size={48}
                  color={NKColors.secondaryBackgroundColor}
                />
              </View>
            )}
          </View>
          <MBSizeBox />
          <Button
            mode="contained-tonal"
            icon={'image'}
            style={{ borderRadius: 5 }}
            onPress={showModal}
          >
            {locale('item.browse')}
          </Button>
        </View>
        <MBSizeBox size={12} />
        <Text>{locale('item.quantity')}</Text>
        <MBSizeBox size={5} />
        <View style={styles.horizonal}>
          <Pressable
            style={styles.countContainer}
            onPress={() =>
              quantity ? setQuantity(quantity - 1) : setQuantity(0)
            }
          >
            <Icon source={'minus'} size={24} color={NKColors.black} />
          </Pressable>
          <MBSizeBox />
          <TextInput
            mode="outlined"
            contentStyle={styles.centerText}
            placeholder={''}
            value={quantity + ''}
            onChangeText={value =>
              value ? setQuantity(parseInt(value)) : setQuantity(0)
            }
          />
          <MBSizeBox />
          <Pressable
            style={styles.countContainer}
            onPress={() =>
              quantity ? setQuantity(quantity + 1) : setQuantity(1)
            }
          >
            <Icon source={'plus'} size={24} color={NKColors.black} />
          </Pressable>
        </View>
        <MBSizeBox size={12} />
        <View style={styles.flexRowJustify}>
          <Text>{locale('item.stock_available')}</Text>
          <Switch value={isSwitchOn} onValueChange={onToggleSwitch}></Switch>
        </View>
        <MBSizeBox size={12} />
        <Button
          mode="elevated"
          buttonColor={NKColors.themeColor}
          textColor={NKColors.white}
          onPress={updateItem}
        >
          {locale('item.update')}
        </Button>

        <Portal>
          <Modal
            visible={visible}
            dismissable={false}
            onDismiss={hideModal}
            contentContainerStyle={styles.modalContainerStyle}
          >
            <View>
              <View style={styles.flexRowJustify}>
                <MBSizeBox>
                  <Text variant="headlineSmall">
                    {locale('item.item_image')}
                  </Text>
                </MBSizeBox>
                <Pressable onPress={hideModal}>
                  <Icon source={'close'} size={28} />
                </Pressable>
              </View>
              {actions.map(({ title, type, options }) => {
                return (
                  <MBSizeBox key={title}>
                    <View style={styles.flexRow}>
                      <Icon
                        source={type === 'capture' ? 'camera' : 'image'}
                        size={24}
                        color={NKColors.black}
                      />
                      <MBSizeBox size={5} />
                      <Text
                        key={title}
                        onPress={() => {
                          onButtonPress(type, options);
                          setVisible(false);
                        }}
                      >
                        {title}
                      </Text>
                    </View>
                  </MBSizeBox>
                );
              })}
            </View>
          </Modal>
        </Portal>
      </View>
    </SafeAreaView>
  );
};

export default EditItemScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  flexRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  flexRowJustify: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  horizonal: {
    alignItems: 'center',
    flexDirection: 'row',
    // justifyContent: 'space-evenly',
  },
  safeAreaContainer: {
    backgroundColor: NKColors.white,
    flex: 1,
  },
  imageContainer: {
    width: 160,
    borderRadius: 10,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: NKColors.disableSelection,
  },
  countContainer: {
    width: 48,
    height: 48,
    padding: 5,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: NKColors.disableSelection,
  },
  centerText: {
    textAlign: 'center',
  },
  image: {
    width: 200,
    height: 200,
  },
  modalContainerStyle: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
});
