import { View } from 'react-native';
import React, { PropsWithChildren } from 'react';

type Props = PropsWithChildren<{
  size?: number;
}>;

export const MBSizeBox = (props: Props) => {
  const { children, size = 12 } = props;

  return <View style={{ padding: size }}>{children}</View>;
};
export default MBSizeBox;
