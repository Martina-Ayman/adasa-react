import { createBrowserRouter } from "react-router";
import NotFound from "../Pages/NotFound/NotFound";
import Home from "../Pages/Home/Home";
import Blog from "../Pages/Blog/Blog";
import About from "../Pages/About/About";
import Layout from "../Pages/Layout/Layout";
import BlogDetails from "../Pages/Blog/BlogDetails";
import Privacy from "../Pages/Privacy/Privacy";
import Terms from "../Pages/Terms/Terms";


export const routes = createBrowserRouter([
    {path:'' , element:<Layout/> , children:[ 
    {index:true, element:<Home/>},
    {path:'*' , element:<NotFound/>},
    {path:'home' , element: <Home/>},
    {path:'blog' , element: <Blog/>},
    {path:'blog/:slug' , element: <BlogDetails/>},
    {path:'about' , element: <About/>},
    {path: 'privacy' ,element: <Privacy/>},
    {path:'terms' , element: <Terms/>}

    ]},


    
])
