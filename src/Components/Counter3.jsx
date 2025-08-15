import React from 'react'
import UseLogic from './UseLogic'

const Counter3 = () => {
   let[count, increment,decrement,reset]= UseLogic(100)
     
  return (
    <div>
       <h1>{count}</h1>
       <button onClick={increment}>Increment</button>
       <button onClick={decrement}>Decrement</button>
       <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Counter3