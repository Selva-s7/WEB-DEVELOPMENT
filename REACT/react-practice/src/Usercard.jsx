function UserCard({id,onSelect,name,role})
{
  return(
    <div>
      <p>{name}</p>
      <p>{role}</p>
      <button onClick={onSelect}>Selected Name</button>
    </div>
  )
}
export default UserCard;