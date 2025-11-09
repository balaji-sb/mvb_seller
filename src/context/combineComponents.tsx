import React, {ComponentProps, FC, JSX} from 'react';
import type {CombineComponentsProps} from './types';

export const combineComponents = (
  ...components: FC<CombineComponentsProps>[]
): FC<CombineComponentsProps> => {
  return components.reduce(
    (AccumulatedComponents, CurrentComponent) => {
      return ({
        children,
      }: ComponentProps<FC<CombineComponentsProps>>): JSX.Element => {
        return (
          <AccumulatedComponents>
            <CurrentComponent>{children}</CurrentComponent>
          </AccumulatedComponents>
        );
      };
    },
    ({children}) => <>{children}</>,
  );
};
