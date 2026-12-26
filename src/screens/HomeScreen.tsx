import { NavigationProp } from '@/navigation/types';
import { useNavigation } from '@react-navigation/native';
import { Text, TouchableOpacity, View } from 'react-native';

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  return (
    <View>
      <TouchableOpacity onPress={() => navigation.navigate('TodoListScreen')}>
        <Text>ToDo Task</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('BleScreen')}>
        <Text>BLE</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("UserListScreen")}>
        <Text>Users List</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;
