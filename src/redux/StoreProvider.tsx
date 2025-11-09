import React, {PropsWithChildren} from 'react';
import {Provider} from 'react-redux';

import {PersistGate} from 'redux-persist/integration/react';
import {persistor, store} from './store';

type Props = PropsWithChildren<{}>;

export const StoreProvider = (props: Props) => {
  const {children} = props;
  console.log('children', children);

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>{children}</PersistGate>
    </Provider>
  );
};
