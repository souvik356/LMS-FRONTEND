import { useState } from 'react';
import { FaUser } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'
import { API } from '../API_LIST/Api'
import { removeUser } from '../slice/loggedInUser'
import toast from "react-hot-toast";
import { useDispatch } from 'react-redux';

const Navbar = () => {
  const [showProfile, setShowProfile] = useState(false);
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const handleLogout = async () => {
    try {
      const response = await fetch(API.logoutURL,{
        method:'POST',
        headers:{
          "Content-type":"application/json"
        },
        credentials: "include"
      })
      const result = await response.json()
      console.log(result);
      
      if(result.success){
        toast.success(result.message)
        dispatch(removeUser())
        navigate('/')
      }
      else{
        toast.error(result.message)
      }

    } catch (error) {
      console.log(error.message || message)
      toast.error('Something went Wrong')
    }
  }
  return (
    <div className="h-16 flex items-center justify-between border-b bg-white px-6 relative">
      <h1 className="text-lg font-semibold">EduLearn.com</h1>

      <div className="relative">
        <FaUser
          className="cursor-pointer text-slate-700 hover:text-black"
          onClick={() => setShowProfile(!showProfile)}
          size={22}
        />

        {showProfile && (
          <div className="absolute right-0 mt-3 w-48 rounded-md bg-white shadow-lg border z-50">
            
            <div className="px-4 py-3">
              <p className="text-sm font-medium text-gray-800">Admin</p>
              <p className="text-xs text-gray-500">admin@edulearn.com</p>
            </div>

            <div className="border-t" />

            <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100">
              Profile
            </button>

            <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100">
              Logout
            </button>

          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
