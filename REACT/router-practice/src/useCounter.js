import { useState } from "react";
function useCounter(start=0)
{
    const [counter,updateCount]=useState(start);
    const increment=()=>updateCount(prev=>prev+1);
    const decrement=()=>updateCount(prev=>prev-1);
    const reset=()=>updateCount(start);
    return {counter,increment,decrement,reset};
}
export default useCounter;