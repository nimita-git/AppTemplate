import React, { useContext } from 'react';
import {
  StatusBar,
  Text,
  TextInput,
  Platform,
} from 'react-native';

import { Provider } from 'react-redux';
import {
  createNavigationContainerRef,
  NavigationContainer,
  DefaultTheme,
} from '@react-navigation/native';

import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ToastProvider } from 'react-native-toast-notifications';

import { store, persister } from '../redux/store';
import { ThemeProvider } from '../theme/ThemeProvider';
import { ThemeContext } from '../theme/ThemeContext';
import { MyStack } from './Navigation/MyStack';

/* Disable font scaling globally */
Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;

TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;

/* Default global text color */
Text.defaultProps.style = {
  ...(Text.defaultProps.style || {}),
  color: '#FFFFFF',
};

/* Navigation Ref */
export const navigationRef = createNavigationContainerRef();
export function navigate(name, params) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
}

/* AppContent must be INSIDE ThemeProvider */
const AppContent = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        // paddingBottom: Platform.OS === 'android' ? StatusBar.currentHeight/2.2 : 0,
      }}
    >
      <MyStack />
    </SafeAreaView>
  );
};

const App = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <StatusBar
          barStyle="light-content"
          backgroundColor={ theme?.APP_THEME_COLOR}
          translucent
        />

        <Provider store={store}>
          <PersistGate loading={null} persistor={persister}>
            <ThemeWrapper />
          </PersistGate>
        </Provider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
};

/* Separate wrapper so ThemeContext is used correctly */
const ThemeWrapper = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: theme?.APP_THEME_COLOR,
        },
      }}
    >
      <ToastProvider closeOnPress={false} swipeEnabled={false}>
        <AppContent />
      </ToastProvider>
    </NavigationContainer>
  );
};

export default App;
