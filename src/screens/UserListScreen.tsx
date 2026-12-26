import { useGetUsersQuery } from '@/state/apis/usersApi';
import { UserData } from '@/types/todoData';
import {
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const UserListScreen = () => {
  const { data } = useGetUsersQuery();

  console.log('data : ', data);

  const renderItem = ({ item }: ListRenderItemInfo<UserData>) => {
    return (
      <View style={styles.item}>
        <Text>{item.firstName + ' ' + item.lastName}</Text>
      </View>
    );
  };

  const keyExtractor = (item: UserData, index: number) => `${item.id}${index}`;

  return (
    <View style={styles.container}>
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        data={data?.users}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    height: 50,
    marginHorizontal: 15,
    borderColor: '#000',
    borderWidth: 1,
    marginVertical: 5,
    justifyContent: 'center',
  },
});

export default UserListScreen;
