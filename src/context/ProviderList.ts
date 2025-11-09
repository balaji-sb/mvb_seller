import { FC } from 'react';

import { MBPaperProvider } from './MBPaperProvider';
import { CombineComponentsProps } from './types';
import { StoreProvider } from '@redux/StoreProvider';
import { TabBarVisibilityProvider } from './TabBarVisibilityContext';

export const ProviderList: Array<FC<CombineComponentsProps>> = [
  StoreProvider,
  MBPaperProvider,
  TabBarVisibilityProvider,
];
