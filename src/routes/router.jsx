import { createBrowserRouter } from "react-router";
import Layout from "../components/Layout/Layout";
import Login from "../pages/Login/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import NotFound from "../pages/NotFound/NotFound";

const router = createBrowserRouter([
  { path: "/", element: <Layout /> },
  { path: "/login", element: <Login /> },
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/*", element: <NotFound /> }
]);
export default router;
