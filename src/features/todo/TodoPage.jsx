import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo, updateTodo } from "./todoSlice";

export default function TodoPage() {
  const todos = useSelector((state) => state.todo.todos || []);
  const dispatch = useDispatch();

  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null); // track todo being edited

  const handleAddOrUpdate = () => {
    if (input.trim() === "") return;

    if (editId !== null) {
      dispatch(updateTodo({ id: editId, text: input.trim() }));
      setEditId(null);
    } else {
      dispatch(addTodo(input.trim()));
    }

    setInput("");
  };

  const handleEdit = (todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  return (
    <div style={{ margin: "20px", padding: "10px", border: "1px solid #ccc" }}>
      <h2>Todo List</h2>
      <p>Total Todos: {todos.length}</p>

      <input
        type="text"
        placeholder="Add or edit todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAddOrUpdate} style={{ marginLeft: "10px" }}>
        {editId !== null ? "Update" : "Add"}
      </button>

      <ul style={{ marginTop: "10px" }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: "5px" }}>
            {todo.text}{" "}
            <button onClick={() => handleEdit(todo)}>Edit</button>{" "}
            <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}