import { useNavigate } from "react-router"
function Login({onLogin})
{
    const navigate=useNavigate();
    function handleSignin()
    {
        onLogin();
        navigate("/dashboard",{replace:true})
    }
    return(
        <>
            <button onClick={handleSignin}>show dashboard</button>
        </>
    )
}
export default Login