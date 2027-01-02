import { useState,useEffect } from "react";
function useFetch(url)
{
    const [data,setData]=useState(null);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(false);
    useEffect(()=>{
        const controller=new AbortController();
        async function load()
        {
            try{
                const res=await fetch(url,{signal:controller.signal})
                if(!res.ok) throw new Error(`Error status${res.status}`);
                setData(await res.json());
            }
            catch(er)
            {
                if(er.name!=="AbortError") setError(er.message)
            }
            finally
            {
                if(!controller.signal.aborted) setLoading(false);
            }
        }
        load();
        return ()=>controller.abort();
    },[url])
    return {data,loading,error};
}
export default useFetch