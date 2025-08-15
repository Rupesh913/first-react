import React from 'react'

const Prop = (props) => {
    let style={
        color :"pink",
        backgroundColor:"black",
        padding:"20px",
        width:"300px",
        border:"4px solid pink",
        textAlign:"center"
    }
  return (
    <div>
        <h1 style={style}>
            Hello {props.text}
        </h1>
    </div>
  )
}

export default Prop