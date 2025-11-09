import React, {useState, useContext, PropsWithChildren} from 'react';

export const TabBarVisibilityContext = React.createContext(null);

type Props = PropsWithChildren<{}>;

export const TabBarVisibilityProvider: React.FC<Props> = props => {
  const {children} = props;
  const [isTabBarVisible, setIsTabBarVisible] = useState(true);

  const showTabBar = () => setIsTabBarVisible(true);
  const hideTabBar = () => setIsTabBarVisible(false);
  const toggleTabBar = () => setIsTabBarVisible(prev => !prev);

  return (
    <TabBarVisibilityContext.Provider
      value={{isTabBarVisible, showTabBar, hideTabBar, toggleTabBar}}>
      {children}
    </TabBarVisibilityContext.Provider>
  );
};

export const useTabBarVisibility = () => useContext(TabBarVisibilityContext);
