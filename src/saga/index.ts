import { all, fork } from 'redux-saga/effects';
import { watchTodoList } from './ToDoSaga';

export default function* rootSaga() {
  yield all([fork(watchTodoList)]);
}
