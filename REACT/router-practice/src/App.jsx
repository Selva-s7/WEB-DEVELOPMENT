import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import NotFound from "./NotFound";
import Contact from "./Contact";
import ProjectDetails from "./ProjectDetails";
import { Route,Routes,NavLink } from "react-router";
import { useState } from "react";
function App()
{
   const [counter,updateCounter]=useState(0)
   const navstyle=({isActive})=>({color:isActive?"green":"blue"})
   const projects=[
    {id:1,name:"Weather FINDER",tech:"JAVASCRIPT"},
    {id:2,name:"CAT-VS-IDENTIFIERS",tech:"PYTORCH CNN"},
    {id:3,name:"Titanic EDA",type:"pandas"}]
  return(
    <>
    <nav>
      <NavLink to="/" style={navstyle}>Home</NavLink>|<NavLink to="/about" style={navstyle}>About</NavLink>|<NavLink to="/project" style={navstyle}>Project</NavLink>| <NavLink to="/hey" style={navstyle}>Other</NavLink>|<NavLink to="/contact" style={navstyle}>Form</NavLink>
      
    </nav>
    <Routes>
      <Route path="/" element={<Home counter={counter} updateCounter={()=>updateCounter(counter+1)}/>}/>
     <Route path="/project" element={<Projects projects={projects}/>}/>
     <Route path="/project/:projectID" element={<ProjectDetails projects={projects}/>}/>
     <Route path="/project/27" element={<ProjectDetails projects={projects}/>}/>
     <Route path="/about" element={<About/>}/>
     <Route path="/contact" element={<Contact/>}/>
     <Route path="*" element={<NotFound/>}/>
    </Routes>
    </>
  )
}
export default App