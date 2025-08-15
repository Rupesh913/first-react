import React, { useState } from 'react'

const Shortcir = () => {
    let[students,setStudents]=useState([
        {Name : "Rohit", Place:"Dange Chowk"},
        {Name : "Harsha", Place:"Akurdi"},
        {Name : "Priya", Place:"Nagpur"},
        {Name : "Krotik", Place:"Nagpur"},
        {Name : "Avinash", Place:"Bidar"},
        {Name : "Pradeep", Place:"Pune"},

    ])
  return (
    <div>
        <ul>
        {students.map((ele)=>{
            return<li>{ele.Name}</li>
        })}
        </ul>
    </div>
  )
}

export default Shortcir