import { useState } from "react";
import toast from "react-hot-toast";
import { API } from "../API_LIST/Api";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addLoggedInUser } from "../slice/loggedInUser";

const Auth = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const loginHandleChange = (e)=>{
    const {name,value} = e.target
    console.log(name,value);
    setLoginData((preve)=>{
      return{...preve, [name]: value}
    })
  }
  const handleLogin = async()=>{
    try {
      const response = await fetch(API.loginURl,{
        method:'POST',
        headers:{
          "Content-type":"application/json"
        },
        body: JSON.stringify(loginData),
        credentials: "include"
      })
      const result = await response.json()
      if(result.success){
        toast.success(result.message)
        dispatch(addLoggedInUser(result.data))
        if(result.data.role == 'ADMIN'){
          navigate('/dashboard/admin')
        }else{
          navigate('/dashboard/courses')
        }
        setLoginData({
          email: "",
          password: "",
        })
      }
      else{
        toast.error(result.message)
      }

    } catch (error) {
      console.log(error.message || message)
      toast.error('Something went Wrong')
    }
  }

  console.log('loginData',loginData);
  
  const [toggleAuth, setToggleAuth] = useState(false);
  return (
    <>
      <div className="border-b border-black p-4">
        <h1 className="font-semibold text-2xl">Welcome to EduLearn.com</h1>
      </div>
      <div className="flex items-center justify-center w-full mt-8">
        {toggleAuth ? (
          // register
          <div className="min-w-90 border border-gray-400 p-2 rounded-md">
            <h2 className="text-xl text-center font-semibold">
              Create Account
            </h2>
            <p className="text-center text-gray-400">Join EduLearn Today</p>

            <div className="mt-4 grid gap-3">
              <div className="grid gap-1.5">
                <label className="font-semibold">Full Name</label>
                <input
                  className="outline-none bg-gray-100 py-1.5 px-2 rounded-md"
                  placeholder="John Doe" name="name"
                />
              </div>

              <div className="grid gap-1.5">
                <label className="font-semibold">Email</label>
                <input
                  className="outline-none bg-gray-100 py-1.5 px-2 rounded-md"
                  placeholder="example@gmail.com" name='email'
                />
              </div>

              <div className="grid gap-1.5">
                <label className="font-semibold">Password</label>
                <input
                  type="password"
                  className="outline-none bg-gray-100 py-1.5 px-2 rounded-md"
                  placeholder="Enter Password" name="password"
                />
              </div>

              <div className="grid gap-1.5">
                <label className="font-semibold">Confirm Password</label>
                <input
                  type="password"
                  className="outline-none bg-gray-100 py-1.5 px-2 rounded-md"
                  placeholder="Confirm Password" 
                />
              </div>

              <button className="bg-black text-white w-full rounded-md p-2">
                Create Account
              </button>

              <p className="text-sm text-center">
                Already have an account?{" "}
                <span
                  onClick={() => setToggleAuth(false)}
                  className="font-semibold text-blue-500 cursor-pointer"
                >
                  Login here
                </span>
              </p>
            </div>
          </div>
        ) : (
          // login
          <div className="min-w-90 border border-gray-400 p-4 rounded-md">
            <h2 className="text-xl text-center font-semibold">Welcome Back</h2>
            <p className="text-center text-gray-400">Login to start now</p>

            <div className="mt-4 grid gap-3">
              <div className="grid gap-1.5">
                <label className="font-semibold">Email</label>
                <input
                  className="outline-none bg-gray-100 py-1.5 px-2 rounded-md"
                  placeholder="example@gmail.com" name="email" value={loginData.email} onChange={(e)=>loginHandleChange(e)}
                />
              </div>

              <div className="grid gap-1.5">
                <label className="font-semibold">Password</label>
                <input
                  type="password"
                  className="outline-none bg-gray-100 py-1.5 px-2 rounded-md"
                  placeholder="Enter password" name='password' value={loginData.password} onChange={(e)=>loginHandleChange(e)}
                />
              </div>

              <button onClick={handleLogin} className="bg-black text-white w-full rounded-md p-2">
                Login
              </button>

              <p className="text-sm text-center">
                Don’t have an account?{" "}
                <span
                  onClick={() => setToggleAuth(true)}
                  className="font-semibold text-blue-500 cursor-pointer"
                >
                  Register here
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Auth;
