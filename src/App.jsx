import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Skills from "./pages/Skills";
import Project from "./pages/Project";
import Experience from "./pages/Experience";
import Footer from "./pages/Footer";
import Testimonial from "./pages/Testimonial";
import ParticlesBackground from "./components/ParticlesBackground";


export default function App(){
  return(
    <div className="relative bg-gradient-to-br from-emerald-900 via-emerald-700 to-teal-600 text-white">
    <ParticlesBackground /> {/*partciles in the background */}
      <Navbar />
      <Home/>
      <About/>
      <Skills/>
      <Project/>
      <Experience/>
      <Testimonial />
      <Contact />
      <Footer />
    </div>
  )
}
