import { createBrowserRouter } from "react-router";
import Layout from "../components/Layout/Layout";
import Login from "../pages/Login/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import NotFound from "../pages/NotFound/NotFound";
import ProtectedRoute from "../components/ProtectedRoute";

const router = createBrowserRouter([
  { path: "/login", element: <Login /> },

  {
    path: "/",
    element: <Layout />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [{ path: "dashboard", element: <Dashboard /> }]
      }
    ]
  },

  { path: "*", element: <NotFound /> }
]);
export default router;
