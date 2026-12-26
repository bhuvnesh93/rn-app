import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  HomeScreen: undefined;
  TodoListScreen: undefined;
  BleScreen: undefined;
  UserListScreen: undefined;
};

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
