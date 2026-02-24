import { useState } from "react";
import styles from "./login.module.css";
import { IoMdLock } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { setAuthState } from "../../redux/authSlice";
import { Navigate, useNavigate } from "react-router";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  const handleSubmit = e => {
    e.preventDefault();
    dispatch(
      setAuthState({
        isAuthenticated: true,
        user: username,
        isLoading: false
      })
    );
    localStorage.setItem(
      "auth",
      JSON.stringify({
        isAuthenticated: true,
        user: username
      })
    );
    navigate("/dashboard");
  };
  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <div>
          <IoMdLock size={50} />
        </div>
        <div className={styles.inputGroup}>
          <div className={styles.inputField}>
            <label>Username:</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
          </div>

          <div className={styles.inputField}>
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.buttonGroup}>
          <button type="submit" className={styles.signInButton}>
            Sign in
          </button>
        </div>
      </div>
    </form>
  );
}

export default Login;
