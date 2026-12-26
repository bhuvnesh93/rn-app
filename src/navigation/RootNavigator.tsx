import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { RootStackParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import TodoListScreen from '../screens/TodoListScreen';
import BleScreen from '../screens/BleScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomeScreen"
      screenOptions={{
        headerShown: true,
        animation: 'none',
      }}
    >
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ headerShown: true }}
      />
      <Stack.Screen
        name="TodoListScreen"
        component={TodoListScreen}
        options={{ headerShown: true }}
      />
      <Stack.Screen
        name="BleScreen"
        component={BleScreen}
        options={{ headerShown: true }}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;
