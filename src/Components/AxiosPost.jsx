import axios from 'axios'
import React from 'react'

const AxiosPost = () => {
    let formData={firstName:'',password:''}
    let[user, setUser]= useState(formData)
    let handleChange=(event)=>{
        setUser({
            ...user,
            [event.target.name] : event.target.value
        })        
    }

    let handleSubmit=(event)=>{
         event.preventDefault()
        console.log(user);

        axios.post("https://jsonplaceholder.typicode.com/users",user)
        .then((result)=>{
            console.log(result);
        })
    }
  return (
    <div>

    </div>
  )
}

export default AxiosPost