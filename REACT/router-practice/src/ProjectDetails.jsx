import { useNavigate } from "react-router";
import { useParams } from "react-router";
function ProjectDetails({projects})
{
    const navigate=useNavigate();
    const {projectID}=useParams();
    const chosenproject=projects.find(p=>p.id===Number(projectID));
    if(!chosenproject)
        return <p>No such project was found</p>
    function handleClick()
    {
        navigate(-1);
    }
    return(
        <>
        <p>{chosenproject.name}</p>
        <p>{chosenproject.tech}</p>
        <button onClick={handleClick}>GO BACK</button>
        </>
    )
}
export default ProjectDetails