import { FiAlignJustify } from "react-icons/fi";
import { NavLink } from "react-router";
import { MdDashboard } from "react-icons/md";
import { RiListOrdered2 } from "react-icons/ri";
import { FaProductHunt } from "react-icons/fa6";

import styles from "./sidebar.module.css";
import { useState } from "react";

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(true);
  return (
    <div
      className={`${styles.sidebar} ${isCollapsed
        ? styles.sidebarCollapsed
        : ""}`}
    >
      <FiAlignJustify
        size={25}
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={`${styles.iconHamb} ${isCollapsed ? styles.iconHambN : ""}`}
      />

      <div className={styles.link}>
        <NavLink
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ""} ${isCollapsed
              ? styles.navItemCollapsed
              : ""}`}
          to="/dashboard"
        >
          <MdDashboard size={22} />
          <span
            className={`${styles.text} ${isCollapsed
              ? styles.textCollapsed
              : ""}`}
          >
            Dashboard
          </span>
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ""} ${isCollapsed
              ? styles.navItemCollapsed
              : ""}`}
          to="/orders"
        >
          <RiListOrdered2 size={22} />
          <span
            className={`${styles.text} ${isCollapsed
              ? styles.textCollapsed
              : ""}`}
          >
            Order
          </span>
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ""} ${isCollapsed
              ? styles.navItemCollapsed
              : ""}`}
          to="/products"
        >
          <FaProductHunt size={22} />
          <span
            className={`${styles.text} ${isCollapsed
              ? styles.textCollapsed
              : ""}`}
          >
            Products
          </span>
        </NavLink>
      </div>
    </div>
  );
}

export default Sidebar;
