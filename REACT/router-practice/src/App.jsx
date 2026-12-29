import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import NotFound from "./NotFound";
import Contact from "./Contact";
import { Route,Routes,NavLink } from "react-router";
import { useState } from "react";
function App()
{
   const [counter,updateCounter]=useState(0)
   const navstyle=({isActive})=>({color:isActive?"green":"blue"})
  return(
    <>
    <nav>
      <NavLink to="/" style={navstyle}>Home</NavLink>|<NavLink to="/about" style={navstyle}>About</NavLink>|<NavLink to="/project" style={navstyle}>Project</NavLink>| <NavLink to="/hey" style={navstyle}>Other</NavLink>|<NavLink to="/contact" style={navstyle}>Form</NavLink>
      
    </nav>
    <Routes>
      <Route path="/" element={<Home counter={counter} updateCounter={()=>updateCounter(counter+1)}/>}/>
     <Route path="/project" element={<Projects/>}/>
     <Route path="/about" element={<About/>}/>
     <Route path="/contact" element={<Contact/>}/>
     <Route path="*" element={<NotFound/>}/>
    </Routes>
    </>
  )
}
export default App