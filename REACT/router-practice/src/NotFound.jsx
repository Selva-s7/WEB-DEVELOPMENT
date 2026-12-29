import { useNavigate } from "react-router"
function NotFound()
{
   const navigate=useNavigate();
    return <button onClick={()=>navigate("/")}>Go Back to Home</button>
}
export default NotFound