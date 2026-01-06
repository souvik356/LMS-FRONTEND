import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
} from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Auth from './auth/Auth';
import Body from './Body';
import Admin from './dashboard/Admin';
import Course from './dashboard/Course';
import MyCourse from './dashboard/MyCourse';
const appRouter = createBrowserRouter([
  {
    path:'/',
    element: <Auth/>
  },
  {
    path:'dashboard',
    element: <Body/>,
    children:[
      {
        path:'admin',
        element: <Admin/>
      },
      {
        path:'courses',
        element: <Course/>
      },
      {
        path:'my-courses',
        element : <MyCourse />
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(<RouterProvider router={appRouter}/>)
