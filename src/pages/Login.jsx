import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getUsers } from "../services/api";
import { loginSuccess } from "../redux/slices/authSlice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();
  const dispatch = useDispatch()

  
  const login = async (e) => {
    e.preventDefault()
    const users = await getUsers();

    const user = users.find(
      (u) => u.email === email && u.favoriteFruit === pass
    );

    if (user) {
      // localStorage.setItem("auth", true);
      // localStorage.setItem("user", JSON.stringify(user))
      dispatch(loginSuccess(user))
      nav("/dashboard");
    } else alert("Invalid");
  };

  return (
    <div className="relative w-full h-screen bg-[url('../src/assets/bg-image.jpg')] bg-fixed bg-no-repeat bg-center object-fill">

      <div className="flex flex-col flex-wrap gap-y-30 content-center w-full sm:w-[500px] md:w-[525px] lg:w-[550px] h-auto sm:h-[500px] bg-transparent relative sm:absolute top-[10%] md:top-[15%] lg:top-[20%] left-0 sm:left-[10%] p-4 sm:p-0">
        <div className="flex min-h-full w-full flex-col justify-center px-6 py-12 lg:px-8 md:w-full min-h-full sm:w-full min-h-full">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">SIGN IN TO USER DASHBOARD</h2>
          </div>

          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form className="space-y-6">
              <div>
                <div className="relative">
                  <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                    <svg className="w-4 h-4 text-body text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                      <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m3.5 5.5 7.893 6.036a1 1 0 0 0 1.214 0L20.5 5.5M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                    </svg>
                  </div>
                  <input type="text" id="input-group-1" onChange={(e) => setEmail(event.target.value)} className="block w-full ps-9 pe-3 py-2.5 bg-white/5 border-b-3 text-white placeholder:text-white lg:text-lg focus:outline-none focus:ring-0 sm:text-sm/6" placeholder="EMAIL" />
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                  <svg className="w-5 h-5 text-white " xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>
                </div>
                <input type="password" id="password" onChange={(e) => setPass(event.target.value)} className="block w-full ps-9 pe-3 py-2.5 bg-white/5 border-b-3 text-white placeholder:text-white lg:text-lg focus:outline-none focus:ring-0 sm:text-sm/6" placeholder="PASSWORD" required />
              </div>

              <div>
                <button onClick={login} className="flex w-full justify-center gap-10 rounded-md bg-white px-3 py-1.5 lg:text-xl text-sm/6 font-semibold text-black hover:bg-indigo-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">SIGN IN</button>
              </div>
              <p className="text-end text-sm/6 text-yellow-300 lg:text-lg font-semibold">
                DON'T HAVE AN ACCOUNT?
                <a href="#" className="font-semibold text-indigo-400 text-yellow-300 lg:text-lg" >SIGN UP</a>
              </p>
            </form>

          </div>
        </div>
      </div>
    </div>
  )
} 
