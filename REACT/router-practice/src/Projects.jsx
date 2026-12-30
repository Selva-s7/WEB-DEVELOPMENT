import { Link } from "react-router"
function Projects({projects})
{
    return(
        <>
        <ul>
        {
            projects.map(p=>(
                <li key={p.id}>
                    <Link to={`/project/${p.id}`}>{p.name}</Link>
                </li>
            ))
        }
       </ul>
      <Link to="/project/27">Yet to be done </Link>
        </>
    
    )
}
export default Projects