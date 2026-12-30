import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import NotFound from "./NotFound";
import Contact from "./Contact";
import ProjectDetails from "./ProjectDetails";
import Layout from "./Layout";
import { Route,Routes} from "react-router";
import { useState } from "react";
function App()
{
   const [counter,updateCounter]=useState(0)
   
   const projects=[
    {id:1,name:"Weather FINDER",tech:"JAVASCRIPT"},
    {id:2,name:"CAT-VS-IDENTIFIERS",tech:"PYTORCH CNN"},
    {id:3,name:"Titanic EDA",type:"pandas"}]
  return(
    <>
    <Routes>
      <Route path="/" element={<Layout/>}>
      <Route index element={<Home counter={counter} updateCounter={()=>updateCounter(counter+1)}/>}/>
      <Route path="project" element={<Projects projects={projects}/>}/>
     <Route path="project/:projectID" element={<ProjectDetails projects={projects}/>}/>
     <Route path="about" element={<About/>}/>
     <Route path="contact" element={<Contact/>}/>
     <Route path="*" element={<NotFound/>}/>
        </Route>
    </Routes>
    </>
  )
}
export default App