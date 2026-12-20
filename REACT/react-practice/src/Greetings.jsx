import { useContext } from "react";
import { NameContext } from "./NameContext";
import { DegreeContext } from "./App";
import Cards from "./Cards";
function Greetings()
{
    const {lname,role,setlname}=useContext(NameContext)
    const degree=useContext(DegreeContext)
    return (
    <div>
         <div>
        <p>Hi I am {lname}</p>
        <p>My role is {role}</p>
        <p>MY degree is {degree}</p>
        <button onClick={()=>setlname("Kalai")}>ChangeName</button>
    </div>
    <Cards/>
    </div>)
}
export default Greetings;