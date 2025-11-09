import { Alert, StyleSheet, View } from 'react-native';
import React from 'react';
import { Button, Icon, Text } from 'react-native-paper';
import { useLocalization } from '@hooks/useLocalization';
import MBSizeBox from '@components/MBSizeBox';
import { ScreenConstants } from '@entity/ScreenConstants';
import { navigate } from '@navigation/RootNavigators';
import { NKColors } from '@utils/NKColors';

type Props = {
  item: {
    id: number;
    title: string;
    image: string;
    quantity: number;
    isAvailable: boolean;
  };
  onClose: () => void;
};

const DeleteModal = (props: Props) => {
  const { item, onClose } = props;
  const { locale } = useLocalization();
  return (
    <View style={styles.itemContainer}>
      <MBSizeBox>
        <View style={styles.container}>
          <Icon source={'delete'} size={28} color={NKColors.errorColor} />
          <MBSizeBox size={8} />
          <Text variant="titleLarge">{locale('item.delete_title')}</Text>
        </View>
        <MBSizeBox size={16} />
        <View style={styles.container}>
          <Button
            mode="outlined"
            icon={'check'}
            textColor={NKColors.errorColor}
            style={{
              borderRadius: 5,
              borderColor: NKColors.errorColor,
            }}
            onPress={() => {
              onClose();
              Alert.alert('Item deleted');
            }}
          >
            {locale('item.yes')}
          </Button>
          <MBSizeBox size={8} />
          <Button
            mode="contained-tonal"
            icon={'close'}
            buttonColor={NKColors.errorColor}
            textColor={NKColors.white}
            style={{ borderRadius: 5 }}
            onPress={() => {
              onClose();
            }}
          >
            {locale('item.cancel')}
          </Button>
        </View>
      </MBSizeBox>
    </View>
  );
};

export default DeleteModal;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemContainer: {
    alignItems: 'center',
  },
});
