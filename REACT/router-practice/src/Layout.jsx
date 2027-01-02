import { NavLink,Outlet} from "react-router"
function Layout()
{   const navstyle=({isActive})=>({color:isActive?"green":"blue"})
    return(
        <>
            <nav>
                 <NavLink to="/" style={navstyle}>Home</NavLink>|<NavLink to="/about" style={navstyle}>About</NavLink>|<NavLink to="/project" style={navstyle}>Project</NavLink>| <NavLink to="/hey" style={navstyle}>Other</NavLink>|<NavLink to="/contact" style={navstyle}>Form</NavLink>|<NavLink to="/dashboard" style={navstyle}>Dashboard</NavLink>|<NavLink to="/panel" style={navstyle}>Panel</NavLink>|<NavLink to="/users" style={navstyle}>USERS</NavLink>
            </nav>
            <Outlet/>
            <footer>END OF PAGE</footer>
        </>
    )
}
export default Layout