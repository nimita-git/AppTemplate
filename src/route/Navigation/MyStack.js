import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { MyDrawer } from './MyDrawer';
import InitialScreen from '../../screens/Auth/InitialScreen';
import LoginScreen from '../../screens/Auth/Login';

const Stack = createNativeStackNavigator();

export function MyStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false ,height:'30%'}}>
      {/* Initial screen shown on app launch */}
      <Stack.Screen name="Initial" component={InitialScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />

      {/* Drawer screens */}
      <Stack.Screen name="MainDrawer" component={MyDrawer} />
    </Stack.Navigator>
  );
}
