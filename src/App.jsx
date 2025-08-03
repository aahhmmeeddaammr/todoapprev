import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import LoginPage from "./components/login-page/login-page";
import RegisterPage from "./components/register-page/register-page";

const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <h1> LOLLLL</h1> },
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
    ],
  },
]);
export default function App() {
  return <RouterProvider router={router}></RouterProvider>;
}
