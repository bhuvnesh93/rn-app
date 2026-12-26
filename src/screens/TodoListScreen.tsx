import { useAppDispatch, useAppSelector } from '@/state/config/hooks';
import { selectToDoData } from '@/state/slices/todoSlice';
import { ToDoData } from '@/types/todoData';
import { useEffect } from 'react';
import {
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const TodoListScreen = () => {
  const dispatch = useAppDispatch();
  const todos = useAppSelector(selectToDoData);
  console.log('todos : ', todos);

  useEffect(() => {
    console.log('1111');
    dispatch({ type: 'GET_TODO_LIST' });
  }, [dispatch]);

  const renderItem = ({ item }: ListRenderItemInfo<ToDoData>) => {
    return (
      <View style={styles.item}>
        <Text>{item.todo}</Text>
      </View>
    );
  };

  const keyExtractor = (item: ToDoData, index: number) => `${item.id}${index}`;

  return (
    <View style={styles.container}>
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        data={todos}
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

export default TodoListScreen;
