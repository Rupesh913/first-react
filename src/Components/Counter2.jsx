import React from 'react'
import UseLogic from './UseLogic'

const Counter2 = () => {
   let[count, increment,decrement]= UseLogic(10)
    
  return (
    <div>
        <h1>{count}</h1>
       <button onClick={increment}>Increment</button>
       <button onClick={decrement}>Decrement</button>
    </div>
  )
}

export default Counter2