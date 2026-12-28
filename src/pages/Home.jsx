import React from 'react'
import {ThemeToggle} from "../components/ThemeToggle"
import StarComponent from "../components/StarComponent"

const Home = () => {
  return (
    <div className="min-h-screen container bg-background text-foreground overflow-x-hidden">
       {/* Theme toggle */}
       <ThemeToggle />
       { /* Background effect */}
       <StarComponent />
    </div>
  )
}

export default Home