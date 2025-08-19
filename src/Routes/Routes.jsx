import {createBrowserRouter,} from "react-router-dom";
import Main from "../Layout/Main";
import Home from "../Pages/Home/Home/Home";
import Menu from "../Pages/Menu/Menu/Menu";
import ContactUs from "../Pages/ContactUs/ContactUs/ContactUs";
import Order from "../Pages/Menu/Order/Order/Order";


  export const router = createBrowserRouter([
    {
      path: "/",
      element: <Main></Main>,
      children:[
        {
            path:'/',
            element: <Home></Home>
        },
        {
          path:'menu',
          element: <Menu></Menu>
        },
         
        {
          path:'order/:category',
          element: <Order></Order>
        },
        {
          path:'contact',
          element:<ContactUs></ContactUs>
          
        }
      ]
    },
  ]);