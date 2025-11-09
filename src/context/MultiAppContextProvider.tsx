import React from 'react';
import {ProviderList} from './ProviderList';
import {combineComponents} from './combineComponents';
import {MultiContextProviderProps} from './types';

export const MultiAppContextProvider: React.FC<MultiContextProviderProps> = ({
  children,
  contextProviders = [],
}) => {
  const CombineProvider = combineComponents(
    ...ProviderList,
    ...contextProviders,
  );
  return <CombineProvider>{children}</CombineProvider>;
};
