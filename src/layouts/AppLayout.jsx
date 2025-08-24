import {NavLink, Outlet} from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const AppLayout = () => {

  const {user, logout} = useAuth();

  return (

    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="topbar">
        <nav className="flex justify-end px-4 py-6">
          <button onClick={logout}>→Logout</button>
        </nav>
      </header>
      <main >
          <Outlet />
      </main>
    </div>


  )

}

export default AppLayout
