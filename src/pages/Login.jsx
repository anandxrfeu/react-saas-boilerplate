import { useState, Fragment } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios"
import {useAuth} from "../context/AuthContext"

const Login  = () => {

  const {login, loading, setLoading} = useAuth()
  const [error, setError] = useState("");

   const [FormData, setFormData] = useState({
    email:"",
    password:""
   })

  const navigate = useNavigate()

  const handleChange = (e) => {
    const {name, value, type} = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value
    }))
   }

   const handleSubmit = async (e) => {
    e.preventDefault()
    setError("");
    setLoading(true);
    try{
      await login(FormData)
      navigate("/app", {replace: true})
    }catch (err) {
      setError(err?.response?.data?.error || "Signup failed");
    } finally {
      setLoading(false);
    }

   }

  const handleToggle = (e) => {
   if(e.target.id === "showSignUp"){
     navigate("/auth/signup", {replace: true})
   }
  }

  return(

      <div id="authScreen" className="min-h-screen flex items-center justify-center px-4 bg-slate-50">
      <div className="w-full max-w-md bg-white rounded-xl pt-8 pr-8 pb-8 pl-8 shadow-xl space-y-8">
        <header className="text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Remindr</h1>
        </header>

        <nav className="flex justify-center space-x-8">
          <button id="showLogin" className="authToggle text-sm font-medium text-blue-600 border-b-2 border-blue-600 pb-1" onClick={handleToggle}>
            Log In
          </button>
          <button id="showSignUp" className="authToggle text-sm font-medium text-slate-500 pb-1 border-b-2 border-transparent hover:text-slate-700" onClick={handleToggle}>
            Sign Up
          </button>
        </nav>

        <form id="loginForm" className="space-y-6" autoComplete="off" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <div className="relative mt-1">
              <input type="email" required="" name="email"  value={FormData.email}  onChange={handleChange}
                     placeholder="you@example.com"
                     className="w-full border border-slate-300 rounded-md py-2 pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="mail" className="lucide lucide-mail absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 stroke-1.5 text-slate-400"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Password</label>
            <div className="relative mt-1">
              <input type="password" required="" placeholder="••••••••" name="password" value={FormData.password} onChange={handleChange}
                     className="w-full border border-slate-300 rounded-md py-2 pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lucide="lock" className="lucide lucide-lock absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 stroke-1.5 text-slate-400"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-md py-2 text-sm">
             {loading? "Creating..." : "Log In"}
          </button>
        </form>

      </div>
    </div>
  )

}

export default Login;
