import {useAuth} from "../context/AuthContext"
import {NavLink} from "react-router-dom"

const Dashboard  = () => {

  const {user} = useAuth();
  //console.log(user)

  return(
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-slate-50">
      <p>Welcome {user.fullName}</p>
      {!user.isEmailVerified && <p>Please verify your email.</p>}
      {!user.isPro && <p>Your subscription is due. Visit the <a className="underline" href="/pricing">Pricing Page</a> to complete the final step.</p>}

    </div>
  )

}

export default Dashboard;
