import { createBrowserRouter } from "react-router";
import Layout from "../components/Layout/Layout";
import Login from "../pages/Login/Login";

const router = createBrowserRouter([
  { path: "/", element: <Layout /> },
  { path: "/login", element: <Login /> }
]);
export default router;
