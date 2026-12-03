"use client"
import { useState } from "react";


export default function Counter(){
    const [count, setCount] = useState(0);
    console.log("Hello from Counter (client)!")
    
    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count+1)}>Add 1</button>
        </div>
    )
}