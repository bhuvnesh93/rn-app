import { TODO_LIST } from '@/service/ApiUrls';
import { apiRequest } from '@/service/Service';
import { saveToDoData } from '@/state/slices/todoSlice';
import { ToDoData } from '@/types/todoData';
import { PayloadAction } from '@reduxjs/toolkit';
import { put, call, takeLatest } from 'redux-saga/effects';

export function* getTodoList(action: PayloadAction) {
  console.log('action : ', action);
  const apiResponse: {
    todos: ToDoData[];
    total: number;
    skip: number;
    limit: number;
  } = yield call(apiRequest, TODO_LIST, 'GET', action.payload);
  console.log('apiResponse : ', apiResponse);
  if (apiResponse.todos.length >= 0) {
    yield put(saveToDoData(apiResponse.todos));
  }
}

export function* watchTodoList() {
  yield takeLatest('GET_TODO_LIST', getTodoList);
}
