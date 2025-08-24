import { NavLink, Outlet } from "react-router-dom";

const AuthLayout = () => {

  return(
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="topbar">
        <nav className="px-6 py-4 ">
          <NavLink to="/">←Back to Home</NavLink>
        </nav>
      </header>
      <main >
          <Outlet />
      </main>
    </div>
  )

}

export default AuthLayout
