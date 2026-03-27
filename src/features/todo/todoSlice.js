import { createSlice } from "@reduxjs/toolkit";

let nextId = 1;

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    todos: [], 
  },
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({ id: nextId++, text: action.payload });
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((t) => t.id !== action.payload);
    },
    updateTodo: (state, action) => {
      const { id, text } = action.payload;
      const index = state.todos.findIndex((t) => t.id === id);
      if (index !== -1) state.todos[index].text = text;
    },
  },
});

export const { addTodo, deleteTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;