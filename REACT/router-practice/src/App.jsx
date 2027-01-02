import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import NotFound from "./NotFound";
import Contact from "./Contact";
import ProjectDetails from "./ProjectDetails";
import Layout from "./Layout";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "./Dashboard";
import Login from "./Login";
import useCounter from "./useCounter";
import useLocalStorage from "./useLocalStorage";
import { Route,Routes} from "react-router";
import Panel from "./panel";
import Users from "./users"
import { memo } from "react";
function Box({label})
{
  console.log(label);
  return <p>{label}</p>
}
const MemoBox=memo(Box);
function App()
{
   const [counter,updateCounter]=useLocalStorage("count",0);
   const [login,setLogin]=useLocalStorage("login",false);
   const projects=[
    {id:1,name:"Weather FINDER",tech:"JAVASCRIPT"},
    {id:2,name:"CAT-VS-IDENTIFIERS",tech:"PYTORCH CNN"},
    {id:3,name:"Titanic EDA",type:"pandas"}]
    const {counter:c,increment,decrement,reset}=useCounter();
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
     <Route path="panel" element={<Panel/>}/>
     <Route path="users" element={<Users/>}/>
      <Route element={<ProtectedRoute isLoggedIn={login}/>}>
        <Route path="dashboard" element={<Dashboard/>}/>
      </Route>
      <Route path="login" element={<Login onLogin={()=>setLogin(true)}/>}/>
        </Route>
    </Routes>
    <p>The count is {c}</p>
    <button onClick={increment}>Increment</button>
    <button onClick={decrement}>Decrement</button>
    <button onClick={reset}>Reset</button>
    <Box label="BOX1"/>
    <MemoBox label="Box2"/>
    </>
  )
}
export default App