import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("swift123");
  const [error, setError] = useState("");

  function handleLogin(e) {

    e.preventDefault();

    if (
      username === "admin" &&
      password === "swift123"
    ) {

      localStorage.setItem(
        "swifttrack_logged_in",
        "true"
      );

      navigate("/");

    } else {

      setError("Invalid Username or Password");

    }
  }

  return (

    <div
      className="login-page"
      id="swifttrack-login-page"
    >

      <div className="login-left">

        <h1>SwiftTrack</h1>

        <h2>Courier Management System</h2>

        <p>
          Manage your POD entries and courier
          records easily.
        </p>

      </div>

      <div className="login-right">

        <form
          className="login-form"
          onSubmit={handleLogin}
        >

          <h2>Admin Login</h2>

          <label>Username</label>

          <input
            type="text"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            required
          />

          <label>Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          {error && (
            <p className="login-error">
              {error}
            </p>
          )}

          <button type="submit">
            Login
          </button>

          <p className="login-demo">
            Demo: admin / swift123
          </p>

        </form>

      </div>

    </div>
  );
}