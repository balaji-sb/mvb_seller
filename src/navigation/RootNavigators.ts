import {
  StackActions,
  createNavigationContainerRef,
} from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

/**
 * navigate to next component
 * @param name
 * @param params
 */
export const navigate = (name: string, params = {}) => {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
};

/**
 * navigate to next component
 * @param name
 * @param params
 */
export const push = (name: string, params = {}) => {
  if (navigationRef.isReady()) {
    const pushAction = StackActions.push(name, params);
    navigationRef.dispatch(pushAction);
  }
};

/**
 * reset navigation
 * @param resetAction
 */
export const reset = (resetAction: any) => {
  if (navigationRef.isReady()) {
    navigationRef.reset(resetAction);
  }
};

/**
 * navigate to previous page
 */
export const navigateBack = () => {
  if (navigationRef.isReady() && navigationRef.canGoBack()) {
    navigationRef.goBack();
  }
};
