import { useContext} from "react";
import { ThemeContext} from "./ThemeContext";
function ThemeButton()
{
    const {theme,toggleTheme}=useContext(ThemeContext)
    const toggle= theme==="Light"?"Dark":"Light"
    return(
        <div>
            <button onClick={()=>toggleTheme(toggle)}>Change Theme</button>
        </div>
    )
}
export  default ThemeButton;