import {
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import NKSearch from '@components/NKSearch';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NKColors } from '@utils/NKColors';
import HomeItem from './components/HomeItem';
import { ItemSeperatorComponent } from '@components/ItemSeperatorComponent';
import MBSizeBox from '@components/MBSizeBox';
import { NKImages } from '@assets/images';
import { useLocalization } from '@hooks/useLocalization';
import NoResultsComponent from '@components/NoResultsComponent';
import { AnimatedFAB, Portal, Modal } from 'react-native-paper';
import { navigate } from '@navigation/RootNavigators';
import { ScreenConstants } from '@entity/ScreenConstants';
import HomeItemDetailModal from './components/HomeItemDetailModal';

const HomeScreen: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');
  const [filteredItems, setFilteredItems] = useState<any>([]);
  const { locale } = useLocalization();
  const [visible, setVisible] = React.useState(false);
  const [selectedItem, setSelectedItem] = useState<any>();

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);
  const containerStyle = { backgroundColor: 'white', padding: 20 };
  const data = [
    {
      id: 1,
      title: 'Thread Bangle 2 Cut 2.4',
      quantity: 1,
      image: 'https://m.media-amazon.com/images/I/515Q3-TanOL.jpg',
      isAvailable: true,
    },
    {
      id: 2,
      title: 'Thread Bangle 2 Cut 2.6',
      quantity: 1,
      image: 'https://m.media-amazon.com/images/I/515Q3-TanOL.jpg',
      isAvailable: true,
    },
    {
      id: 3,
      title: 'Double bell thread box',
      image:
        'https://aarimaterials.com/wp-content/uploads/2024/08/Double-Bell-Silk-Thread-for-Embroidery-1-Box-of-10-Mixed-Colours-2No-2.webp',
      quantity: 5,
      isAvailable: true,
    },
    {
      id: 4,
      title: 'Thread Bangle 2 Cut 2.4',
      image: 'https://m.media-amazon.com/images/I/515Q3-TanOL.jpg',
      quantity: 1,
      isAvailable: true,
    },
    {
      id: 5,
      title: 'Thread Bangle 2 Cut 2.6',
      quantity: 1,
      image: 'https://m.media-amazon.com/images/I/515Q3-TanOL.jpg',
      isAvailable: true,
    },
    {
      id: 6,
      title: 'Double bell thread box',
      quantity: 3,
      isAvailable: false,
      image:
        'https://aarimaterials.com/wp-content/uploads/2024/08/Double-Bell-Silk-Thread-for-Embroidery-1-Box-of-10-Mixed-Colours-2No-2.webp',
    },
  ];

  useEffect(() => {
    if (searchValue.trim() === '' && data) {
      // If search query is empty, show all data
      setFilteredItems(data);
    } else {
      // Filter data based on search query
      const lowerCaseQuery = searchValue.toLowerCase();
      const newData = data?.filter(item => {
        return item.title.toLowerCase().includes(lowerCaseQuery);
      });
      setFilteredItems(newData);
    }
  }, [searchValue, locale]); // Re-run effect whenever searchQuery changes

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.centerItem}>
        <Image
          style={styles.logo}
          source={NKImages.sellerAppLogo}
          resizeMode="stretch"
        />
      </View>
      <MBSizeBox size={5} />
      <NKSearch
        value={searchValue}
        onChangeText={value => setSearchValue(value)}
      />
      <MBSizeBox size={8} />

      {filteredItems?.length > 0 ? (
        <FlatList
          columnWrapperStyle={styles.flexContainer}
          numColumns={2}
          data={filteredItems}
          renderItem={({ item }) => (
            <HomeItem
              item={item}
              // onPress={(item: any) => {
              //   showModal();
              //   setSelectedItem(item);
              // }}
            />
          )}
          ItemSeparatorComponent={ItemSeperatorComponent}
        />
      ) : (
        <NoResultsComponent />
      )}
      <AnimatedFAB
        icon={'plus'}
        label={'Label'}
        extended={false}
        onPress={() => navigate(ScreenConstants.ADD_ITEM_SCREEN)}
        animateFrom={'right'}
        iconMode={'static'}
        style={[styles.fabStyle]}
      />
      <Portal>
        <Modal
          visible={visible}
          onDismiss={hideModal}
          contentContainerStyle={containerStyle}
        >
          <HomeItemDetailModal item={selectedItem} onClose={() => {}} />
        </Modal>
      </Portal>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: NKColors.backgroundColor,
  },
  flexContainer: {
    gap: 10,
  },
  logo: {
    width: 60,
    height: 60,
  },
  centerItem: {
    alignItems: 'center',
  },
  fabStyle: {
    bottom: 16,
    right: 16,
    position: 'absolute',
  },
});
