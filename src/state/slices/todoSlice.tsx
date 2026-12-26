import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ToDoData } from '../../types/todoData';
import { RootState } from '../config/types';

interface ToDoState {
  todos: ToDoData[];
}

const initialState: ToDoState = {
  todos: [],
};

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    saveToDoData: (state, action: PayloadAction<ToDoData[]>) => {
      state.todos = action.payload;
    },
  },
});

export const { saveToDoData } = todoSlice.actions;

export const selectToDoData = (state: RootState) => state.todo.todos;

export const todoSliceReducer = todoSlice.reducer;
