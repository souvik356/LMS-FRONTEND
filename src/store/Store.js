import { configureStore } from "@reduxjs/toolkit";
import loggedInUser from "../slice/loggedInUser";

const store = configureStore({
  reducer: {
    loggedInUser: loggedInUser
  }
});

export default store;
