import { useState } from "react";
import styles from "./login.module.css";
import { IoMdLock } from "react-icons/io";
import { useDispatch } from "react-redux";
import { setAuthState } from "../../redux/authSlice";
import { redirect } from "react-router";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = () => {
    dispatch(
      setAuthState({
        isAuthenticated: true,
        user: { username, password },
        isLoading: false
      })
    );
    redirect("/dashboard");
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
          <button className={styles.signInButton}>Sign in</button>
        </div>
      </div>
    </form>
  );
}

export default Login;
