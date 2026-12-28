
function Home({counter,updateCounter})
{
    return(
       <>
        <p>You have clicked the home button {counter}</p>
        <button onClick={updateCounter}>click</button>
       </>
    )
}
export default Home