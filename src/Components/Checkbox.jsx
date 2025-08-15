import React, { useState } from 'react'

const Checkbox = () => {
     let [subject,setSubject]=useState({
        SQL:false,
        Java:false,
        Pyhton:false,
        Webtech:false
     })

     let handleSubject=()=>{
        setSubject({
            ...subject,[event.target.name] :event.target.checked
        })
     }

     let handleSubmit =(event)=>{
        event.preventDefault()
        console.log(subject);
        
     }
  return (

    <form action="" onSubmit={handleSubmit}>
         <div onChange={handleSubject}>
        <br />
        <input type="checkbox" name='SQL' />SQL <br />
        <input type="checkbox" name='Java' />Java  <br />
        <input type="checkbox" name='Python' />Python  <br />
        <input type="checkbox" name='Webtech' />Webtech
        </div>

    <button>Submit</button>

    </form>
  )
}

export default Checkbox