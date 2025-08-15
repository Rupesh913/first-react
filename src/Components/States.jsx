import React from 'react'

const States = () => {

    function msg(){
        console.log("Hello Im Msg");  
    }

    function printName(value){
        console.log(`Hello ${value}`);
        
    }
  return (
    <div>

      {/* wrong way to write a function. */}

      <button onClick={alert("Button Clicked !")}>Click Me.</button>
       

    
       {/* correct  way to write a function. */}


      <button onClick={()=>{ alert("Button Clicked!")}}>Click Me.</button>

      <button onClick={msg}>Click for msg..</button>

      <button onClick={()=>{printName("Ayush")}}>Print Name.</button>

    </div>
  )
}

export default States