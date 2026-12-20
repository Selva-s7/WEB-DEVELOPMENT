import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
function Cards()
{
    const {theme,toggleTheme}=useContext(ThemeContext)
    const toggle= theme==="Light"?"Dark":"Light"
    return(
        <div style={{color:theme}}>
            <button onClick={()=>toggleTheme(toggle)}>Change theme</button>
        </div>
    )
}
export default Cards;