import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { navigateBack } from '@navigation/RootNavigators';
import { Icon } from 'react-native-paper';
import { NKColors } from '@utils/NKColors';

type Props = {
  title: string;
};

const NKHeader = (props: Props) => {
  const { title } = props;
  return (
    <View style={styles.flexRowItem}>
      <Pressable onPress={() => navigateBack()}>
        <Icon source={'arrow-left'} size={24} />
      </Pressable>
      <Text style={styles.placeTitle}>{title}</Text>
    </View>
  );
};

export default NKHeader;

const styles = StyleSheet.create({
  placeTitle: {
    fontWeight: '600',
    fontSize: 18,
    marginStart: 16,
  },
  flexRowItem: {
    flexDirection: 'row',
    alignContent: 'center',
    padding: 12,
  },
});
