import styles from "./login.module.css";
import { IoMdLock } from "react-icons/io";

function Login() {
  return (
    <form className={styles.form}>
      <div className={styles.formGroup}>
        <div>
          <IoMdLock size={50} />
        </div>
        <div className={styles.inputGroup}>
          <label>Username</label>
          <input type="text" />

          <label>Password</label>
          <input type="password" />
        </div>

        <div className={styles.buttonGroup}>
          <button className={styles.signInButton}>Sign in</button>
        </div>
      </div>
    </form>
  );
}

export default Login;
