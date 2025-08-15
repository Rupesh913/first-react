import React, { useMemo, useState } from 'react'

const Memo = () => {
    let[add, setAdd]=useState(0)
    let[sub, setSub]=useState(0)

    let multiply= useMemo(()=>{
        console.log("Happy Independence Day");
        return add*10;
    },[add])

  return (
    <div> 
         <h1></h1>
        <button onClick={()=>setAdd(add+1)}>Addition</button>
        {multiply}
        <span>{add}</span>
        <br /><br />

        <button onClick={()=>setSub(sub-1)}>Minus</button>
        <span>{sub}</span>
    </div>
  )
}

export default Memo