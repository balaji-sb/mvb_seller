import { Image, StyleSheet, View } from 'react-native';
import React from 'react';
import { Button, Text } from 'react-native-paper';
import { NKColors } from '@utils/NKColors';
import { useLocalization } from '@hooks/useLocalization';
import MBSizeBox from '@components/MBSizeBox';
import { ScreenConstants } from '@entity/ScreenConstants';
import { navigate, navigateBack } from '@navigation/RootNavigators';

type Props = {
  item: {
    id: number;
    title: string;
    image: string;
    quantity: number;
    isAvailable: boolean;
  };
  onClose: (value: string) => void;
};

const HomeItemDetailModal = (props: Props) => {
  const { item, onClose } = props;
  const { locale } = useLocalization();
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={{ uri: item.image }}
        resizeMode="center"
      />
      <View style={styles.right}>
        <Text variant="labelLarge">{item.title}</Text>
        <Text>{`${locale('home.quantity')} : ${item.quantity}`}</Text>
        <MBSizeBox size={10} />
        <View style={styles.container}>
          <Button
            mode="contained-tonal"
            icon={'pencil'}
            style={{ borderRadius: 5 }}
            onPress={() => {
              onClose('edit');
              navigate(ScreenConstants.EDIT_ITEM_SCREEN);
            }}
          >
            {locale('item.edit')}
          </Button>
          <MBSizeBox size={8} />
          <Button
            mode="contained-tonal"
            icon={'close'}
            buttonColor={NKColors.errorColor}
            textColor={NKColors.white}
            style={{ borderRadius: 5 }}
            onPress={() => {
              onClose('delete');
            }}
          >
            {locale('item.delete')}
          </Button>
        </View>
      </View>
      <View
        style={
          item.isAvailable
            ? [styles.stockAvailable, styles.stockAvailability]
            : [styles.stockNotAvailable, styles.stockAvailability]
        }
      />
    </View>
  );
};

export default HomeItemDetailModal;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    // paddingHorizontal: 5,
    // paddingVertical: 8,
    // justifyContent: 'center',
    // alignItems: 'center',
    // backgroundColor: NKColors.ftue1Bg,
    borderRadius: 8,
  },
  image: {
    width: 100,
    height: 100,
    margin: 5,
    borderRadius: 5,
  },
  right: {
    marginHorizontal: 10,
    marginTop: 10,
  },
  stockAvailability: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    top: 5,
    left: 5,
  },
  stockAvailable: {
    backgroundColor: 'green',
  },
  stockNotAvailable: {
    backgroundColor: 'red',
  },
});
