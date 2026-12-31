import React from 'react'
import {ThemeToggle} from "../components/ThemeToggle";
import StarComponent from "../components/StarComponent";
import Navbar from "../components/Navbar"
import HeroSection from "../components/HeroSection";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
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
        <Skills/>
        <Projects/>
        <Contact/>
        <Footer />
       </main>
    </div>
  )
}

export default Home