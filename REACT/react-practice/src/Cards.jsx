import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
function Cards()
{
    const {theme,toggleTheme}=useContext(ThemeContext)
   
    return(
        <p style={{color:theme==="Light"?"red":"green"}}>THE DISPLAY COLOR IS {theme}</p>
    )
}
export default Cards;