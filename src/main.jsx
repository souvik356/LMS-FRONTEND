import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
} from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Auth from "./auth/Auth";
import Body from "./Body";
import Admin from "./dashboard/Admin";
import Course from "./dashboard/Course";
import MyCourse from "./dashboard/MyCourse";
import store from "./store/Store.js";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Auth />,
  },
  {
    path: "dashboard",
    element: <Body />,
    children: [
      {
        path: "admin",
        element: <Admin />,
      },
      {
        path: "courses",
        element: <Course />,
      },
      {
        path: "my-courses",
        element: <MyCourse />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <>
      <Toaster position="top-right" />
      <RouterProvider router={appRouter} />
    </>
  </Provider>
);
