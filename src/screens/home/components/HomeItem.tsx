import { Image, Pressable, StyleSheet, View } from 'react-native';
import React from 'react';
import { Portal, Modal, Text, Icon } from 'react-native-paper';
import { NKColors } from '@utils/NKColors';
import { useLocalization } from '@hooks/useLocalization';
import HomeItemDetailModal from './HomeItemDetailModal';
import MBSizeBox from '@components/MBSizeBox';
import DeleteModal from './DeleteModal';

type Props = {
  item: {
    id: number;
    title: string;
    image: string;
    quantity: number;
    isAvailable: boolean;
  };
  onPress?: () => void;
};

const HomeItem = (props: Props) => {
  const { item } = props;
  const { locale } = useLocalization();
  const [visible, setVisible] = React.useState(false);
  const [deleteModalvisible, setDeleteModalVisible] = React.useState(false);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const showDeleteModal = () => setDeleteModalVisible(true);
  const hideDeleteModal = () => setDeleteModalVisible(false);

  return (
    <Pressable style={styles.container} onPress={showModal}>
      <Image
        style={styles.image}
        source={{ uri: item.image }}
        resizeMode="center"
      />
      <View style={styles.right}>
        <Text variant="labelLarge">{item.title}</Text>
        <Text>{`${locale('home.quantity')} : ${item.quantity}`}</Text>
      </View>
      <View
        style={
          item.isAvailable
            ? [styles.stockAvailable, styles.stockAvailability]
            : [styles.stockNotAvailable, styles.stockAvailability]
        }
      />
      <Portal>
        <Modal
          visible={visible}
          onDismiss={hideModal}
          contentContainerStyle={styles.modalContainerStyle}
        >
          <View>
            <View style={styles.flexRowJustify}>
              <Text variant="titleLarge">{locale('item.item_details')}</Text>

              <Pressable onPress={hideModal}>
                <Icon source={'close'} size={28} />
              </Pressable>
            </View>
            <MBSizeBox size={10} />
            <HomeItemDetailModal
              item={item}
              onClose={(value: string) => {
                hideModal();
                value === 'delete' && showDeleteModal();
              }}
            />
          </View>
        </Modal>

        <Modal
          visible={deleteModalvisible}
          onDismiss={hideDeleteModal}
          contentContainerStyle={styles.modalContainerStyle}
        >
          <DeleteModal item={item} onClose={() => hideDeleteModal()} />
        </Modal>
      </Portal>
    </Pressable>
  );
};

export default HomeItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    paddingHorizontal: 5,
    paddingVertical: 8,
    flex: 1 / 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: NKColors.white,
    borderRadius: 8,
    borderWidth: 0.35,
    borderColor: NKColors.secondaryBackgroundColor,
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
    top: 8,
    right: 8,
  },
  stockAvailable: {
    backgroundColor: 'green',
    opacity: 0.6,
  },
  stockNotAvailable: {
    backgroundColor: NKColors.secondaryBackgroundColor,
    opacity: 0.6,
  },
  modalContainerStyle: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  flexRowJustify: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
