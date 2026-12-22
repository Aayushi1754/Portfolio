import React,{useState, useEffect} from 'react'
import Logo from "../assets/Logo.png"
import OverlayMenu from "./OverlayMenu";
import { FiMenu } from "react-icons/fi";

const Navbar = () => {
  const [menuOpen, setMenuOpen]=useState(false);
  const [visible,setVisible]=useState(true);
  return (
    <>
    <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${ visible ?"translate-y-0" :"-translate-y-full"}`}> {/* // it ensures that if we scroll downwards then this navabr gets above and disappeared */}
      <div className="flex items-center space-x-2">
        <img src={Logo} alt ="logo" className="w-10 h-5" />
        <div className="text-2xl font-bold text-white hidden sm:block">
          Aayushi </div>
      </div>
      <div className=" block lg:absolute lg:left-1/2 lg:transform lg:- translate-x-1/2">
      <button onClick={() => setMenuOpen(true)}
        className=" text-white text-3xl focus outline-none">
        <FiMenu />
      </button>

      </div>
      <div className="hidden lg:block">
        <a href="#contact" className="bg-gradient-to-r from-pink-500 to-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-lg hover:opacity-90 transition opacity duration-300">
          Reach out </a>

      </div>

    </nav>
    <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)}/>
    </>
  )
}

export default Navbar