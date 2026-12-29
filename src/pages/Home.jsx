import React from 'react'
import {ThemeToggle} from "../components/ThemeToggle";
import StarComponent from "../components/StarComponent";
import Navbar from "../components/Navbar"
import HeroSection from "../components/HeroSection";
import About from "../components/About";
const Home = () => {
  return (
    <div className="min-h-screen container bg-background text-foreground overflow-x-hidden">
       {/* Theme toggle */}
       <ThemeToggle />
       { /* Background effect */}
       <StarComponent />
       <Navbar/>
       <main>
        <HeroSection />
        <About />
       </main>
    </div>
  )
}

export default Home