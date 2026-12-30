import { Navigate,Outlet } from "react-router"
function ProtectedRoute({isLoggedIn})
{
    if(!isLoggedIn) return <Navigate to="/login" replace/>
    return <Outlet/>
}
export default ProtectedRoute