// Using "useState" build count number game
import {useState} from "react";


export default function Counter() {
    const [count, setCount] = useState(0);  //initialization

    function inCount(){
        setCount(count => count + 1);
    }

    return (
        <div>
            <h1>Count  = {count}</h1>
            <button onClick={inCount}>Increase Count</button>
        </div>
    );
}