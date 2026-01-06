import { Outlet } from "react-router-dom"
import Navbar from "./component/Navbar"
import Sidebar from './component/Sidebar'

const Body = ()=>{
  return(
    <div className="h-screen grid grid-cols-[240px_1fr] grid-rows-[64px_1fr]">
    <div className='col-span-2 row-span-1'>
      <Navbar />
    </div>
    <div className="row-span-1">
      <Sidebar />
    </div>

    <main className='p-4'>
       <Outlet/>
    </main>
  </div>
  )
}

export default Body