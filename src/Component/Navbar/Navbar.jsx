import { NavLink } from "react-router";
import { Link } from 'react-router';
import MyImgNav from '../../assets/img-11.png'
import  { Search } from 'lucide-react'
import { X } from 'lucide-react'
import { Menu } from 'lucide-react'
import './Navbar.css';
import { useState } from "react";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
  return <>
  <nav className="navbar-bg fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-xl">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className='flex justify-between items-center h-20'>
            <Link className='flex items-center gap-3 group' to={"/"}>
            <div className='relative w-12 h-12 rounded-xl overflow-hidden group-hover:scale-105 duration-300'>
                <img src={MyImgNav} alt="Photography Logo" className='w-full h-full object-cover'/>
            </div>
            <div className='flex flex-col'>
                <span className='text-xl font-bold bg-linear-to-r from-white to-neutral-300 bg-clip-text text-transparent'>عدسة</span>
                <span className='text-sm text-orange-400/80 hidden sm:block tracking-wide'>عالم التصوير الفوتوغرافي</span>
            </div>
            </Link>

            <div className='hidden md:flex items-center'>
                <div className='nav-links flex items-center rounded-full p-1.5 border'>
                    <NavLink end className={({ isActive}) => `p-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400 hover:text-white
                        ${isActive ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
                        : "text-neutral-400 hover:text-white" }`} 
                    to={"/"}>الرئيسية
                    </NavLink>

                    <NavLink className={({ isActive}) => `p-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400 hover:text-white
                        ${isActive ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
                        : "text-neutral-400 hover:text-white" }`} 
                        to={"/blog"}>المدونة</NavLink>

                    <NavLink className={({ isActive}) => `p-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400 hover:text-white
                        ${isActive ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
                        : "text-neutral-400 hover:text-white" }`} 
                        to={"/about"}>من نحن</NavLink>


                </div>

            </div>

            <div className="hidden md:flex items-center gap-3">
                <button className="nav-search p-3 text-neutral-500 hover:text-orange-500 rounded-xl transition-all duration-300 border border-transparent">
                    <Search />
                </button>
                <Link to="/blog" className="btn-nav text-sm">ابدأ القراءة</Link>
            </div>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="nav-search md:hidden p-3 text-neutral-400 hover:text-white rounded-xl transition-all duration-300 border border-transparent">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
        {isMenuOpen && (
            <div className="md:hidden overflow-hidden transition-all duration-300 max-h-80 pb-6">
            <div className="nav-links backdrop-blur-xl rounded-2xl p-4 border">
                <div className="flex flex-col space-x-1">
                    <NavLink
                    to="/" end
                    onClick={() => setIsMenuOpen(false)} className={({ isActive }) =>
                        `px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                            isActive
                            ? "bg-orange-500/10 text-orange-500 border border-orange-500/30"
                            : "text-neutral-400 hover:bg-[#1a1a1a] hover:text-white"}`
                        }>
                            الرئيسية
                            </NavLink>
                            
                            <NavLink
                            to="/blog" 
                            onClick={() => setIsMenuOpen(false)} className={({ isActive }) =>
                                `px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                                    isActive
                                    ? "bg-orange-500/10 text-orange-500 border border-orange-500/30"
                                    : "text-neutral-400 hover:bg-[#1a1a1a] hover:text-white"}`
                                }>
                                    المدونة
                                    </NavLink>
                                    
                                    <NavLink
                                    to="/about" onClick={() => setIsMenuOpen(false)} className={({ isActive }) =>
                                        `px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                                            isActive
                                            ? "bg-orange-500/10 text-orange-500 border border-orange-500/30"
                                            : "text-neutral-400 hover:bg-[#1a1a1a] hover:text-white"}`
                                        }>
                                            من نحن
                                            </NavLink>
                                            
                                            <Link to="/blog" onClick={() => setIsMenuOpen(false)} 
                                            className="btn-nav text-sm text-center mt-2">
                                                ابدأ القراءة
                                            </Link>
                </div>
            </div>
        </div>
        )}
    </div>
  </nav>
  </>
}



