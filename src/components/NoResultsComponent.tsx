import {Image, StyleSheet, View} from 'react-native';
import React from 'react';
import {NKImages} from '@assets/images';

const NoResultsComponent = () => {
  return (
    <View style={styles.container}>
      <Image source={NKImages.noResults} style={styles.image} />
    </View>
  );
};

export default NoResultsComponent;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 250,
    height: 250,

    // resizeMode: 'center',
  },
});
