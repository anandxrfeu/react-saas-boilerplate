import {createBrowserRouter} from "react-router-dom";
import MarketingLayout from "../layouts/MarketingLayout"
import AuthLayout from "../layouts/AuthLayout"
import AppLayout from "../layouts/AppLayout"
import Landing from "../pages/Landing"
import Dashboard from "../pages/Dashboard"
import Login from "../pages/Login"
import Signup from "../pages/SignUp";
import Pricing from "../pages/Pricing";
import Success from "../pages/checkout/Success";
import Settings from "../pages/Settings"
import RequireAuth from "../components/RequireAuth"

const router = createBrowserRouter([

  {
    element: <MarketingLayout />,
    children: [
      {path: "/", element: <Landing />},
      {path: "/pricing", element: <Pricing />},
      {path: "/success", element: <Success />},
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {path: "login", element:<Login />},
      {path: "signup", element:<Signup />}
    ],
  },
  {
    path: "/app",
    element: <RequireAuth />,
    children: [
      {
        element: <AppLayout />,
        children : [
          {index: true, element: <Dashboard />},
          {path: "settings", element: <Settings />}
        ]

      }
    ]
  }


])

export default router;
