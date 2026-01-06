import { useSelector } from 'react-redux';
import {useNavigate} from 'react-router-dom'
const Sidebar = () => {
  const navigate = useNavigate()

  const loggedInUser = useSelector((state)=>state.loggedInUser.value)
  console.log('loggedInUser',loggedInUser);
  
  return (
    <div className="bg-slate-900 flex flex-col h-full text-white p-4">
      {loggedInUser.role == 'ADMIN' && <button onClick={()=>navigate('admin')} className="text-left px-4 py-2 rounded-md hover:bg-slate-700 transition">
        Admin Dashboard
      </button>}
      <button onClick={()=>navigate('courses')} className="text-left px-4 py-2 rounded-md hover:bg-slate-700 transition">
        Courses
      </button>
      <button onClick={()=>navigate('my-courses')} className="text-left px-4 py-2 rounded-md hover:bg-slate-700 transition">
        My Courses
      </button>
    </div>
  );
};

export default Sidebar;
