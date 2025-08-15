import React, { useState } from 'react'

const State = () => {

    let [count, setCount] = useState(0)
    let [user,setUser]=useState("Ayush")
    let [num,setNum]=useState([10,20,30,40])
    let [emp,setEmp]=useState({FirstName :"Rupesh", Salary:12345})
    // let handleIncrement =() =>{
    //     setCount(count +1)
    // }

    // let handleDecrement =() =>{
    //     setCount(count -1)
    // }

    // let handleReset =() =>{
    //     setCount(count =0)
    // }
  return (
    <div>
        <h1>Counter :{count}</h1>
        <button onClick={()=>{setCount(count +1)}}>Increment</button>
        <button onClick={()=>{setCount(count -1)}}>Decrement</button>
        <button onClick={()=>{setCount(count =0)}}>Reset</button>

        <h1>{user}</h1>
        <h1>{num}</h1>
        <h1>{num[3] +6}</h1>
        <h2>{emp.FirstName}</h2>
        <h2>{emp.Salary}</h2>


    </div>
    
  )
}

export default State