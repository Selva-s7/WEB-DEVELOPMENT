import { useState } from "react";
import { useEffect } from "react";
function useLocalStorage(key,initial)
{
    const [counter,updateCounter]=useState(()=>{
        const saved=localStorage.getItem(key);
        return saved!==null?JSON.parse(saved):initial
    });
    useEffect(()=>{
          localStorage.setItem(key,JSON.stringify(counter))
    },[counter,key])
    return [counter,updateCounter];
}
export default useLocalStorage