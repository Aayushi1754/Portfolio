import React from 'react'
import {ThemeToggle} from "../components/ThemeToggle"

const Home = () => {
  return (
    <div className="min-h-screen container bg-background text-foreground overflow-x-hidden">
       {/* Theme toggle */}
       <ThemeToggle />
       { /* Background effect */}
    </div>
  )
}

export default Home