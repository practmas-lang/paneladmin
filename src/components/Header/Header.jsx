import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { logout } from "../../redux/authSlice";
import { IoPersonCircleSharp } from "react-icons/io5";
import { IoIosLogOut } from "react-icons/io";

import styles from "./header.module.css";
import { useEffect, useRef, useState } from "react";

function Header() {
  const user = useSelector(state => state.auth.user);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    const handleClickOutSide = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutSide);
    return () => document.removeEventListener("mousedown", handleClickOutSide);
  }, []);

  const handleLogut = () => {
    localStorage.removeItem("auth");
    dispatch(logout());
    navigate("/login", { replace: true });
  };
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <span>Logo</span>
        <div className={styles.information}>
          <div
            className={styles.personal}
            onClick={() => setShowDropdown(prev => !prev)}
            ref={dropdownRef}
          >
            <p>
              <IoPersonCircleSharp size={25} />
            </p>
            <span>
              {user}
            </span>
            {showDropdown &&
              <div className={styles.dropdown} onClick={handleLogut}>
                <IoIosLogOut size={25} />
                <button className={styles.button}>Logout</button>
              </div>}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
