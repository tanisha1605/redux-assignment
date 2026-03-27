import React from "react";
import Login from "./features/auth/Login";
import ProductList from "./features/products/ProductList";
import TodoPage from "./features/todo/TodoPage"; // match your file name exactly

export default function App() {
  return (
    <div>
      <Login />
      <ProductList />
      <TodoPage />
    </div>
  );
}