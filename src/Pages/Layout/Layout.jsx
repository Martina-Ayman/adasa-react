import { Outlet } from "react-router";
import Navbar from "../../Component/Navbar/Navbar";
import Footer from "../../Component/Footer/Footer";

import favicon from "../../assets/favicon (1).png"
import ScrollToTop from "../../Component/ScrollTop/ScrollToTop";


export default function Layout() {
  return <>
  <link rel="icon" href={favicon} />
  <title>عدسة - عالم التصوير</title>

  <ScrollToTop/>
    <Navbar/>
    <Outlet/>
    <Footer/>

  </>
    
  
}
