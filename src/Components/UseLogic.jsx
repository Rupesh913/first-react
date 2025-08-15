import React,{useState} from 'react'

const UseLogic = (iniVal=0) => {
   let [count,setCount]= useState(iniVal)
  
      let increment=()=>{
          setCount(count+1)
      }
  
      let decrement=()=>{
          setCount(count-1)
      }

      let reset =()=>{
          setCount(count=0)
      }


       return[count,increment,decrement,reset]
}

export default UseLogic