import { createBrowserRouter, Navigate } from "react-router";
import Layout from "../components/Layout/Layout";
import Login from "../pages/Login/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import NotFound from "../pages/NotFound/NotFound";
import ProtectedRoute from "../components/ProtectedRoute";
import Users from "../pages/Users/Users";
import Products from "../pages/Products/Products";

const isAuth = localStorage.getItem("auth");
const router = createBrowserRouter([
  {
    path: "/",
    element: isAuth
      ? <Navigate to="/dashboard" replace />
      : <Navigate to="/login" replace />
  },
  { path: "/login", element: <Login /> },
  {
    element: <Layout />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          { path: "dashboard", element: <Dashboard /> },
          { path: "users", element: <Users /> },
          { path: "products", element: <Products /> }
        ]
      }
    ]
  },

  { path: "*", element: <NotFound /> }
]);
export default router;
