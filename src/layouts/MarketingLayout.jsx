import { NavLink, Outlet, useLocation } from "react-router-dom";

const MarketingLayout = () => {

  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="topbar">
        <nav className="flex items-center justify-between px-6 py-4 ">
          {/* Left-aligned */}
          <div>
            {location.pathname !== "/" && (

            <NavLink
              to="/"
              className={({ isActive }) =>
                `${
                  isActive ? "text-blue-600 underline" : "text-gray-800 hover:text-blue-600"
                }`
              }
            >
              ←Back to Home
            </NavLink>
             )}
          </div>

          {/* Right-aligned */}
          <div className="space-x-6">
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                isActive ? "text-blue-600 underline" : "text-gray-700 hover:text-blue-600"
              }
            >
              Pricing
            </NavLink>

            <NavLink
              to="/auth/login"
              className={({ isActive }) =>
                isActive ? "text-blue-600 underline" : "text-gray-700 hover:text-blue-600"
              }
            >
              Login
            </NavLink>

            <NavLink
              to="/auth/signup"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg ${
                  isActive
                    ? "bg-blue-700 text-white"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`
              }
            >
              Get Started
            </NavLink>
          </div>
        </nav>
      </header>
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}

export default MarketingLayout
