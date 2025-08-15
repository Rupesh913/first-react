import React, { useState } from 'react'
import UseLogic from './UseLogic'

const Counter = () => {
   let[count, increment,decrement]= UseLogic()
  return (
    <div>
       <h1>{count}</h1>
       <button onClick={increment}>Increment</button>
       <button onClick={decrement}>Decrement</button>
    </div>
  )
}

export default Counter