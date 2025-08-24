import {Navigate, Outlet, useLocation} from "react-router-dom";
import {useAuth} from "../context/AuthContext"

const RequireAuth  = () => {
  const {user} = useAuth();
  const location = useLocation();

  if(!user){
    const from = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/auth/login?from=${from}`} replace />;
  }

  return <Outlet />

}

export default RequireAuth;
