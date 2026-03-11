import { createBrowserRouter, Navigate } from "react-router";
import Layout from "../components/Layout/Layout";
import Login from "../pages/Login/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import NotFound from "../pages/NotFound/NotFound";
import ProtectedRoute from "../components/ProtectedRoute";
import Products from "../pages/Products/Products";
import Orders from "../pages/Order/Orders";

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
          { path: "orders", element: <Orders /> },
          { path: "products", element: <Products /> }
        ]
      }
    ]
  },

  { path: "*", element: <NotFound /> }
]);
export default router;
