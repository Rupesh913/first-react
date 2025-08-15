import React from 'react'

const Components = () => {

    //object css we have used for second h1 tag below.
    let style ={
        color:"blue",
        backgroundColor: "pink",
        fontSize:"5rem"
    }
  return (
    <div>
        {/*inline css*/}
        <h1 style={{color: "blue",backgroundColor:"black"}}> Hello Rupesh</h1>
        
        {/*Object css*/}
        <h1 style={style}> Hello Akshay</h1>
    </div>
  )
}

export default Components