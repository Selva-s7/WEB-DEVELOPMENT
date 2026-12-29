import { useNavigate } from "react-router";
import { useState } from "react";
function Contact()
{
    const [name,setName]=useState("");
    const [msg,setmsg]=useState("");
    const navigate=useNavigate();
    function checkForm(e)
    {
        e.preventDefault();
        if(name.trim()==="")
        {
            setmsg("ENTER VALID NAME");
            return;
        }
        navigate("/thanks");
    }
    return(
        <>
            <form onSubmit={checkForm}>
                <input type="text" value={name} onChange={e=>setName(e.target.value)} />
                <p>{msg}</p>
                <button type="submit">Submit</button>
            </form>
        </>
    )
}
export default Contact