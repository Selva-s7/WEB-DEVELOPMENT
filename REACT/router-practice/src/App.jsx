import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import { Route,Routes,Link } from "react-router";
import { useState } from "react";
function App()
{
   const [counter,updateCounter]=useState(0)
  return(
    <>
    <nav>
      <Link to="/">Home</Link>|<Link to="/about">About</Link>|<Link to="/project">Project</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Home counter={counter} updateCounter={()=>updateCounter(counter+1)}/>}/>
     <Route path="/project" element={<Projects/>}/>
     <Route path="/about" element={<About/>}/>
    </Routes>
    </>
  )
}
export default App