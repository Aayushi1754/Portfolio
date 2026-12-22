import React,{useState,useEffect} from 'react'

const CustomCursor = () => {
const [position,setPosition]=useState({x:0,y:0}) // now we want that just as our mouse moves, the cursor should also move and also their should be animation of the cursor

useEffect(() =>
{
  const moveHandler=(e) => {
    setPosition({x:e.clientX, y:e.ClientY}) // updating the position of the cursor juts as mouse moves
  };

  window.addEventListener("mousemove", moveHandler); // when when the mouse move this event handler will call this to update the position of the cursor
return() => window.removeEventListener("mousemove", moveHandler); // wehn the component gets unmounted to when the it is closed, then instead of running continously it should stop and terminate

})
  return (
    <div className="pointer-events-none fixed top-0 left-0 z-[9999]" style={{transform :`translate(${position.x -40}px, ${position.y -40}px)`}}> {/* pointer -event none mean it should not block anything and z[9999] means it should always remain on top of all other elements and this styling is done such that the cursor is in betwene the glow/ animation and -40 on both x and y axis ensures this that it is in center */}
    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-blue-500 blur-3xl opacity-80" />
      </div>
  )
}

export default CustomCursor