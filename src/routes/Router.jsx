import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Books from "../Pages/Homepage/Books/Books";
import Homepage from "../Pages/Homepage/Homepage";

 export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children:[
      {
      index:true,
      element:<Homepage/>,
    },
    {
      path:"/books",
      element: <Books />,

    }
  ],
  errorElement:<h3>Page Not Found </h3>
  },

])