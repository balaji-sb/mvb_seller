import {FC} from 'react';

export interface CombineComponentsProps {
  children?: React.ReactNode;
}

export interface MultiContextProviderProps {
  children?: React.ReactNode;
  contextProviders?: Array<FC<CombineComponentsProps>>;
}
