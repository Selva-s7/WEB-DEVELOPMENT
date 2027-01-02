import useFetch from "./useFetch";
function users()
{
    const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/usershy ");
    if(loading) return <p>Loading</p>;
    if(error) return <p>ERROR:{error}</p>;
   return(
    <ul>
        {
            data.map(d=><li key={d.id}>{d.name}</li>)
        }
    </ul>
   )
}
export default users