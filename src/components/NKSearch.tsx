import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { TextInput } from 'react-native-paper';
import { useLocalization } from '@hooks/useLocalization';

type Props = {
  placeHolder?: string;
  value: string;
  onChangeText: (value: string) => void;
};

const NKSearch = (props: Props) => {
  const { locale } = useLocalization();
  const { placeHolder = locale('common.search'), value, onChangeText } = props;
  return (
    <TextInput
      left={<TextInput.Icon icon={'database-search'} size={24} />}
      value={value}
      placeholder={placeHolder}
      label={placeHolder ? placeHolder : locale('common.search')}
      onChangeText={text => onChangeText(text)}
      clearButtonMode="while-editing"
      mode="outlined"
      returnKeyLabel={locale('common.search')}
      returnKeyType="search"
    />
  );
};

export default NKSearch;

const styles = StyleSheet.create({});
