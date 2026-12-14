import { useContext } from "react";
import { NameContext } from "./NameContext";
import { DegreeContext } from "./App";
function Greetings()
{
    const {lname,role,setlname}=useContext(NameContext)
    const degree=useContext(DegreeContext)
    return <div>
        <p>Hi I am {lname}</p>
        <p>My role is {role}</p>
        <p>MY degree is {degree}</p>
        <button onClick={()=>setlname("Kalai")}>ChangeName</button>
    </div>
}
export default Greetings;