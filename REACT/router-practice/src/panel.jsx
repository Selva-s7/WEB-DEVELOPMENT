import useCounter from "./useCounter";
function Panel()
{
    const {counter,increment,decrement,reset}=useCounter();
    return(
        <>
            <p>{counter}</p>
            <button onClick={increment}>INCREMENT</button>
            <button onClick={decrement}>DECREMENT</button>
            <button onClick={reset}>RESET</button>
        </>
    )
}
export default Panel;