// src/features/auth/Login.jsx
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "./authSlice";

export default function Login() {
  const dispatch = useDispatch();
  const error = useSelector((state) => state.auth.error);
  const user = useSelector((state) => state.auth.user);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // dispatch login thunk
    dispatch(loginUser({ username, password }));
  };

  return (
    <div style={{ padding: "20px" }}>
      {!user ? (
        <>
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
          </form>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <p>
            <b>For testing:</b> Username: <i>emilys</i>, Password: <i>emilyspass</i>
          </p>
        </>
      ) : (
        <h3>Welcome, {user.firstName || user.username}!</h3>
      )}
    </div>
  );
}